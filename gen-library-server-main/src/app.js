const express = require('express');
const cors = require('cors');
const { ObjectId } = require('mongodb');
const { HttpError, parseBook, parseReturnDate, serializeBook } = require('./validation');

const DEFAULT_ORIGINS = [
  'https://genlibrary.netlify.app',
  'https://gen-library.web.app',
  'https://gen-library.firebaseapp.com',
  'http://localhost:5173',
];
const CATALOG = 'allBooks';
const SHELVES = ['manga', 'mystery', 'history', 'sciFi'];

// Reads stock as an integer even where an older record stored it as a string.
const STOCK = { $convert: { input: '$quantity', to: 'int', onError: 0, onNull: 0 } };

const handle = fn => (req, res, next) => fn(req, res).catch(next);

function parseId(value) {
  if (typeof value !== 'string' || !/^[a-f\d]{24}$/i.test(value)) throw new HttpError(400, 'Invalid id.');
  return new ObjectId(value);
}

function createApp({ db, verifyToken, adminEmails = [], extraOrigins = [] }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({
    origin: [...DEFAULT_ORIGINS, ...extraOrigins],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400,
  }));
  app.use(express.json({ limit: '100kb' }));

  const requireUser = handleNext(async req => {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) throw new HttpError(401, 'Please log in to continue.');
    let claims;
    try {
      claims = await verifyToken(token);
    } catch (error) {
      if (/^ERR_J/.test(error.code) && error.code !== 'ERR_JWKS_TIMEOUT') {
        throw new HttpError(401, 'Your session has expired. Please log in again.');
      }
      console.error('Token verification failed:', error.message);
      throw new HttpError(503, 'Could not verify your login. Please try again.');
    }
    if (!claims.email) throw new HttpError(403, 'Your account needs an email address to use the library.');
    const email = claims.email.toLowerCase();
    // A verified address is required, or anyone could register an admin's email.
    const isAdmin = claims.email_verified === true && adminEmails.includes(email);
    req.user = {
      email: claims.email,
      name: claims.name || '',
      role: isAdmin ? 'admin' : 'member',
      // Until ADMIN_EMAILS is set, every signed-in reader can add and edit books.
      canManage: isAdmin || adminEmails.length === 0,
      canDelete: isAdmin,
    };
  });

  const allow = permission => (req, res, next) =>
    next(req.user[permission] ? undefined : new HttpError(403, 'Only library admins can do that.'));

  async function findBook(id) {
    const _id = parseId(id);
    for (const collection of [CATALOG, ...SHELVES]) {
      const book = await db.collection(collection).findOne({ _id });
      if (book) return { book, collection };
    }
    throw new HttpError(404, 'Book not found.');
  }

  const changeStock = (collection, _id, amount) =>
    db.collection(collection).findOneAndUpdate(
      amount < 0 ? { _id, $expr: { $gte: [STOCK, -amount] } } : { _id },
      [{ $set: { quantity: { $add: [STOCK, amount] } } }],
      { returnDocument: 'after' },
    );

  app.get('/', (req, res) => res.json({ name: 'Gen Library API', status: 'ok' }));
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', database: db.status(), uptime: Math.round(process.uptime()) });
  });

  app.get('/me', requireUser, (req, res) => res.json(req.user));

  // Books
  app.get('/allBooks', handle(async (req, res) => {
    const books = await db.collection(CATALOG).find().toArray();
    res.json(books.map(serializeBook));
  }));

  app.get(['/books/:id', '/allBooks/:id', ...SHELVES.map(shelf => `/${shelf}/:id`)], handle(async (req, res) => {
    const { book } = await findBook(req.params.id);
    res.json(serializeBook(book));
  }));

  // Shelves hold copies of catalog books. Returning the catalog record where one
  // exists keeps a title's stock the same wherever it is shown.
  for (const shelf of SHELVES) {
    app.get(`/${shelf}`, handle(async (req, res) => {
      const shelved = await db.collection(shelf).find().toArray();
      const catalog = await db.collection(CATALOG).find({ name: { $in: shelved.map(book => book.name) } }).toArray();
      res.json(shelved.map(book => {
        const matches = catalog.filter(item => item.name === book.name && item.author === book.author);
        const sameStock = matches.find(item => Number(item.quantity) === Number(book.quantity));
        return serializeBook(sameStock || matches[0] || book);
      }));
    }));
  }

  app.post('/allBooks', requireUser, allow('canManage'), handle(async (req, res) => {
    const result = await db.collection(CATALOG).insertOne(parseBook(req.body));
    res.status(201).json({ insertedId: result.insertedId });
  }));

  app.put('/allBooks/:id', requireUser, allow('canManage'), handle(async (req, res) => {
    const book = parseBook(req.body);
    const { book: existing, collection } = await findBook(req.params.id);
    const result = await db.collection(collection).updateOne({ _id: existing._id }, { $set: book });
    if (!result.matchedCount) throw new HttpError(404, 'Book not found.');
    res.json({ matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  }));

  app.delete('/allBooks/:id', requireUser, allow('canDelete'), handle(async (req, res) => {
    const { book, collection } = await findBook(req.params.id);
    if (await db.collection('borrowedBooks').findOne({ service: String(book._id) })) {
      throw new HttpError(409, 'This book is on loan. It can be deleted once every copy is returned.');
    }
    const result = await db.collection(collection).deleteOne({ _id: book._id });
    res.json({ deletedCount: result.deletedCount });
  }));

  // Loans. The reader always comes from the verified token, never the request.
  app.get('/borrowedBooks', requireUser, handle(async (req, res) => {
    res.json(await db.collection('borrowedBooks').find({ email: req.user.email }).toArray());
  }));

  app.post('/borrowedBooks', requireUser, handle(async (req, res) => {
    const loans = db.collection('borrowedBooks');
    const { email } = req.user;
    const date = parseReturnDate(req.body?.date);
    const { book, collection } = await findBook(req.body?.bookId);
    const service = String(book._id);
    const duplicate = () => new HttpError(409, 'You already have this book. Return it before borrowing it again.');

    if (await loans.findOne({ email, service })) throw duplicate();

    // Checking and reducing stock in one operation keeps it from going below 0.
    const updated = await changeStock(collection, book._id, -1);
    if (!updated) throw new HttpError(409, 'No copies are available right now.');

    const customerName = typeof req.body.customerName === 'string' ? req.body.customerName.trim().slice(0, 100) : '';
    const loan = {
      customerName: customerName || req.user.name || email,
      email,
      service,
      shelf: collection,
      loanKey: `${email}:${service}`,
      name: book.name,
      author: book.author,
      category: book.category,
      rating: serializeBook(book).rating,
      image: book.image,
      borrowedAt: new Date().toISOString(),
      date,
    };
    try {
      const result = await loans.insertOne(loan);
      res.status(201).json({ insertedId: result.insertedId, quantity: updated.quantity, date });
    } catch (error) {
      await changeStock(collection, book._id, 1);
      throw error.code === 11000 ? duplicate() : error;
    }
  }));

  app.delete('/borrowedBooks/:id', requireUser, handle(async (req, res) => {
    const loan = await db.collection('borrowedBooks').findOneAndDelete({
      _id: parseId(req.params.id),
      email: req.user.email,
    });
    if (!loan) throw new HttpError(404, 'Loan not found. It may already be returned.');
    // Loans made before stock tracking never reduced stock, so they don't restore it.
    if (loan.loanKey) await changeStock(loan.shelf, new ObjectId(loan.service), 1);
    res.json({ deletedCount: 1 });
  }));

  app.use((req, res) => res.status(404).json({ message: 'Not found.' }));

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.status >= 400 && error.status < 600) {
      const message = error.type === 'entity.parse.failed' ? 'The request was not valid JSON.' : error.message;
      return res.status(error.status).json({ message });
    }
    console.error(`${req.method} ${req.path} failed:`, error.message);
    if (/^Mongo/.test(error.name)) {
      return res.status(503).json({ message: 'The library database is unavailable. Please try again shortly.' });
    }
    return res.status(500).json({ message: 'Something went wrong on our side.' });
  });

  return app;
}

// Runs an async check, then passes control on only if it did not throw.
function handleNext(fn) {
  return (req, res, next) => fn(req).then(() => next(), next);
}

module.exports = { createApp };
