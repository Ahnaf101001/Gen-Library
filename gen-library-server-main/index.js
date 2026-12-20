require('dotenv').config();
const { createApp } = require('./src/app');
const { createTokenVerifier } = require('./src/auth');
const { createDatabase, mongoUriFromEnv } = require('./src/db');

const list = value => (value || '').split(',').map(item => item.trim()).filter(Boolean);

const db = createDatabase(mongoUriFromEnv(process.env));
const app = createApp({
  db,
  verifyToken: createTokenVerifier(process.env.FIREBASE_PROJECT_ID || 'gen-library'),
  adminEmails: list(process.env.ADMIN_EMAILS).map(email => email.toLowerCase()),
  extraOrigins: list(process.env.CLIENT_ORIGINS),
});

const port = process.env.PORT || 5000;
const server = app.listen(port, '0.0.0.0', () => console.log(`Gen Library API is running on port ${port}`));
db.connect();

process.on('SIGTERM', () => {
  server.close(async () => {
    await db.close();
    process.exit(0);
  });
});

module.exports = app;
