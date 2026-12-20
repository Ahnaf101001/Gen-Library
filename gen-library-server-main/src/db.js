const { MongoClient, ServerApiVersion } = require('mongodb');

const RETRY_MS = 30000;

// Accepts credentials whether or not they were already percent-encoded.
function encodeCredential(value) {
  try {
    return encodeURIComponent(decodeURIComponent(value));
  } catch {
    return encodeURIComponent(value);
  }
}

function mongoUriFromEnv(env) {
  if (env.MONGODB_URI) return env.MONGODB_URI;
  if (!env.DB_USER || !env.DB_PASS) return null;
  const host = env.DB_HOST || 'cluster0.vis12hn.mongodb.net';
  return `mongodb+srv://${encodeCredential(env.DB_USER)}:${encodeCredential(env.DB_PASS)}@${host}/?retryWrites=true&w=majority&appName=Cluster0`;
}

// Connects in the background and keeps retrying, so a slow or unreachable
// database never stops the web server from starting.
function createDatabase(uri, name = 'genLibraryDB') {
  let client = null;
  let status = 'not configured';

  if (uri) {
    try {
      client = new MongoClient(uri, {
        serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
        serverSelectionTimeoutMS: 8000,
      });
      status = 'connecting';
    } catch (error) {
      status = 'misconfigured';
      console.error('Invalid MongoDB settings:', error.message);
    }
  } else {
    console.error('MongoDB is not configured. Set DB_USER and DB_PASS, or MONGODB_URI.');
  }

  async function connect() {
    if (!client) return;
    try {
      await client.connect();
      // One active loan per reader per book. Older records have no loanKey.
      await client.db(name).collection('borrowedBooks').createIndex(
        { loanKey: 1 },
        { unique: true, partialFilterExpression: { loanKey: { $exists: true } } },
      );
      status = 'connected';
      console.log('Connected to MongoDB');
    } catch (error) {
      status = 'unavailable';
      console.error('MongoDB connection failed, retrying:', error.message);
      setTimeout(connect, RETRY_MS).unref();
    }
  }

  return {
    connect,
    status: () => status,
    collection: collectionName => {
      if (!client) {
        throw Object.assign(new Error('The database is not configured.'), { status: 503 });
      }
      return client.db(name).collection(collectionName);
    },
    close: () => client?.close(),
  };
}

module.exports = { createDatabase, mongoUriFromEnv };
