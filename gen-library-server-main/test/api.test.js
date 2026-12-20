const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { ObjectId } = require('mongodb');
const { MongoMemoryServer } = require('mongodb-memory-server-core');
const { createApp } = require('../src/app');
const { createDatabase } = require('../src/db');
const { createTokenVerifier } = require('../src/auth');

const users = {
  admin: { email: 'admin@example.com', email_verified: true, name: 'Admin' },
  impostor: { email: 'admin@example.com', email_verified: false },
  ann: { email: 'ann@example.com', name: 'Ann' },
  bob: { email: 'bob@example.com', name: 'Bob' },
};
const verifyToken = async token => {
  if (users[token]) return users[token];
  return createTokenVerifier('gen-library')(token);
};
const inDays = days => new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);
const validBook = {
  name: 'Emma', author: 'Jane Austen', category: 'Novel', description: 'd', text: 't',
  quantity: '3', rating: '4.5', image: 'https://example.com/emma.jpg',
};

let mongo, db;
const servers = [];
const start = async options => {
  const server = createApp({ db, verifyToken, adminEmails: ['admin@example.com'], ...options }).listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  servers.push(server);
  return `http://127.0.0.1:${server.address().port}`;
};
let base;
const call = async (method, path, { as, body, headers, root = base } = {}) => {
  const res = await fetch(root + path, {
    method,
    headers: { 'content-type': 'application/json', ...(as && { authorization: `Bearer ${as}` }), ...headers },
    body: body && (typeof body === 'string' ? body : JSON.stringify(body)),
  });
  const text = await res.text();
  return { status: res.status, headers: res.headers, data: text ? JSON.parse(text) : null };
};
const addBook = async (fields = {}, collection = 'allBooks') => {
  const { insertedId } = await db.collection(collection).insertOne({ ...validBook, quantity: 2, rating: 4, ...fields });
  return String(insertedId);
};
const stock = async id => (await call('GET', `/books/${id}`)).data.quantity;

before(async () => {
  mongo = await MongoMemoryServer.create();
  db = createDatabase(mongo.getUri());
  await db.connect();
  assert.equal(db.status(), 'connected');
  base = await start();
});
after(async () => {
  servers.forEach(server => server.close());
  await db.close();
  await mongo.stop();
});
beforeEach(() => Promise.all(['allBooks', 'manga', 'borrowedBooks'].map(name => db.collection(name).deleteMany({}))));

test('health and root return JSON', async () => {
  assert.equal((await call('GET', '/')).data.status, 'ok');
  assert.equal((await call('GET', '/health')).data.database, 'connected');
  assert.equal((await call('GET', '/nope')).status, 404);
});

test('CORS allows only known origins', async () => {
  const preflight = origin => call('OPTIONS', '/borrowedBooks', {
    headers: { origin, 'access-control-request-method': 'POST', 'access-control-request-headers': 'authorization,content-type' },
  });
  for (const origin of ['https://genlibrary.netlify.app', 'https://gen-library.web.app', 'http://localhost:5173']) {
    const res = await preflight(origin);
    assert.equal(res.status, 204);
    assert.equal(res.headers.get('access-control-allow-origin'), origin);
    assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
    assert.match(res.headers.get('access-control-allow-headers'), /Authorization/);
  }
  assert.equal((await preflight('https://evil.example')).headers.get('access-control-allow-origin'), null);
});

test('stays up without a database', async () => {
  const root = await start({ db: createDatabase(null) });
  assert.equal((await call('GET', '/health', { root })).status, 200);
  assert.equal((await call('GET', '/allBooks', { root })).status, 503);
});

test('rejects missing and forged tokens', async () => {
  assert.equal((await call('GET', '/borrowedBooks')).status, 401);
  assert.equal((await call('GET', '/borrowedBooks', { as: 'garbage' })).status, 401);
  const part = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${part({ alg: 'none' })}.${part({ email: 'ann@example.com', sub: 'x' })}.`;
  assert.equal((await call('GET', '/borrowedBooks', { as: unsigned })).status, 401);
});

test('only verified admins manage books', async () => {
  assert.equal((await call('POST', '/allBooks', { as: 'ann', body: validBook })).status, 403);
  assert.equal((await call('POST', '/allBooks', { as: 'impostor', body: validBook })).status, 403);
  const created = await call('POST', '/allBooks', { as: 'admin', body: validBook });
  assert.equal(created.status, 201);
  const path = `/allBooks/${created.data.insertedId}`;
  assert.equal((await call('GET', path)).data.quantity, 3);
  assert.equal((await call('PUT', path, { as: 'admin', body: { ...validBook, name: 'Emma 2' } })).data.modifiedCount, 1);
  assert.equal((await call('GET', path)).data.name, 'Emma 2');
  assert.equal((await call('DELETE', path, { as: 'admin' })).data.deletedCount, 1);
  assert.equal((await call('GET', path)).status, 404);
});

test('without ADMIN_EMAILS anyone signed in can edit but not delete', async () => {
  const root = await start({ adminEmails: [] });
  const created = await call('POST', '/allBooks', { as: 'ann', body: validBook, root });
  assert.equal(created.status, 201);
  assert.equal((await call('DELETE', `/allBooks/${created.data.insertedId}`, { as: 'ann', root })).status, 403);
});

test('validates input', async () => {
  for (const bad of [{ quantity: -1 }, { quantity: '' }, { quantity: 1.5 }, { rating: 6 }, { rating: 'x' }, { name: ' ' }, { image: 'javascript:alert(1)' }, { image: 'cover' }]) {
    assert.equal((await call('POST', '/allBooks', { as: 'admin', body: { ...validBook, ...bad } })).status, 400, JSON.stringify(bad));
  }
  assert.equal((await call('POST', '/allBooks', { as: 'admin', body: '{oops' })).status, 400);
  assert.equal((await call('GET', '/allBooks/not-an-id')).status, 400);
  // Updating a missing book must not create one.
  assert.equal((await call('PUT', `/allBooks/${new ObjectId()}`, { as: 'admin', body: validBook })).status, 404);
  assert.equal(await db.collection('allBooks').countDocuments(), 0);
});

test('borrowing and returning track stock, including string quantities', async () => {
  const bookId = await addBook({ quantity: '2' });
  const body = { bookId, date: inDays(7) };
  const loan = await call('POST', '/borrowedBooks', { as: 'ann', body });
  assert.equal(loan.status, 201);
  assert.equal(loan.data.quantity, 1);
  assert.equal((await call('POST', '/borrowedBooks', { as: 'ann', body })).status, 409);
  assert.equal(await stock(bookId), 1);
  assert.equal((await call('DELETE', `/allBooks/${bookId}`, { as: 'admin' })).status, 409);

  const path = `/borrowedBooks/${loan.data.insertedId}`;
  assert.equal((await call('GET', '/borrowedBooks', { as: 'bob' })).data.length, 0);
  assert.equal((await call('DELETE', path, { as: 'bob' })).status, 404);
  assert.equal((await call('DELETE', path, { as: 'ann' })).status, 200);
  assert.equal((await call('DELETE', path, { as: 'ann' })).status, 404);
  assert.equal(await stock(bookId), 2);
});

test('simultaneous requests cannot oversell or duplicate', async () => {
  const one = await addBook({ quantity: 1 });
  const race = await Promise.all(['ann', 'bob', 'admin'].map(as =>
    call('POST', '/borrowedBooks', { as, body: { bookId: one, date: inDays(3) } })));
  assert.deepEqual(race.map(r => r.status).sort(), [201, 409, 409]);
  assert.equal(await stock(one), 0);

  const many = await addBook({ quantity: 10 });
  const doubles = await Promise.all(Array.from({ length: 5 }, () =>
    call('POST', '/borrowedBooks', { as: 'ann', body: { bookId: many, date: inDays(3) } })));
  assert.equal(doubles.filter(r => r.status === 201).length, 1);
  assert.equal(await stock(many), 9);
});

test('rejects bad return dates', async () => {
  const bookId = await addBook();
  for (const date of [undefined, '', 'soon', '2026-02-31', inDays(-2), inDays(60)]) {
    assert.equal((await call('POST', '/borrowedBooks', { as: 'ann', body: { bookId, date } })).status, 400, String(date));
  }
  assert.equal(await stock(bookId), 2);
});

test('returning an older loan leaves stock alone', async () => {
  const bookId = await addBook();
  const { insertedId } = await db.collection('borrowedBooks').insertOne({ email: 'ann@example.com', service: bookId, date: '' });
  assert.equal((await call('DELETE', `/borrowedBooks/${insertedId}`, { as: 'ann' })).status, 200);
  assert.equal(await stock(bookId), 2);
});

test('shelves show the catalog record for the same title', async () => {
  const id = await addBook({ name: 'Naruto', quantity: 5 });
  await addBook({ name: 'Naruto', quantity: 9 }, 'manga');
  const onlyShelf = await addBook({ name: 'Bleach', quantity: 4 }, 'manga');
  const { data } = await call('GET', '/manga');
  assert.deepEqual(data.map(book => [book._id, book.quantity]), [[id, 5], [onlyShelf, 4]]);
  assert.equal((await call('POST', '/borrowedBooks', { as: 'ann', body: { bookId: onlyShelf, date: inDays(2) } })).status, 201);
  assert.equal(await stock(onlyShelf), 3);
});
