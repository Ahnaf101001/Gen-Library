const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_LOAN_DAYS = 30;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const TEXT_FIELDS = { name: 200, author: 200, category: 100, description: 1000, text: 5000 };

function parseBook(body) {
  const book = {};
  for (const [field, max] of Object.entries(TEXT_FIELDS)) {
    const value = typeof body?.[field] === 'string' ? body[field].trim() : '';
    if (!value) throw new HttpError(400, `The ${field} field is required.`);
    if (value.length > max) throw new HttpError(400, `The ${field} field must be ${max} characters or fewer.`);
    book[field] = value;
  }

  const isBlank = value => value === undefined || value === null || String(value).trim() === '';
  const quantity = Number(body.quantity);
  if (isBlank(body.quantity) || !Number.isInteger(quantity) || quantity < 0 || quantity > 100000) {
    throw new HttpError(400, 'Quantity must be a whole number from 0 to 100000.');
  }
  const rating = Number(body.rating);
  if (isBlank(body.rating) || !(rating >= 0 && rating <= 5)) {
    throw new HttpError(400, 'Rating must be a number from 0 to 5.');
  }

  let url;
  try {
    url = new URL(body.image);
  } catch {
    throw new HttpError(400, 'Image must be a valid URL.');
  }
  if (!['http:', 'https:'].includes(url.protocol)) throw new HttpError(400, 'Image must be an http or https URL.');

  return { ...book, quantity, rating, image: url.href };
}

function parseReturnDate(value, now = Date.now()) {
  const time = /^\d{4}-\d{2}-\d{2}$/.test(value ?? '') ? Date.parse(`${value}T00:00:00Z`) : NaN;
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value) {
    throw new HttpError(400, 'Choose a valid return date.');
  }
  // The browser enforces the exact range in local time. A day of slack on each
  // side keeps readers in every timezone from being rejected here.
  const today = Date.parse(new Date(now).toISOString().slice(0, 10));
  if (time < today || time > today + (MAX_LOAN_DAYS + 1) * DAY_MS) {
    throw new HttpError(400, `The return date must be within the next ${MAX_LOAN_DAYS} days.`);
  }
  return value;
}

// Some older records store numbers as strings, or hold junk text.
function serializeBook(book) {
  const quantity = Math.floor(Number(book.quantity));
  const rating = Number(book.rating);
  return {
    ...book,
    quantity: quantity > 0 ? quantity : 0,
    rating: rating >= 0 && rating <= 5 ? rating : 0,
  };
}

module.exports = { HttpError, parseBook, parseReturnDate, serializeBook };
