# Gen Library

An online library: search the catalog, see live availability, borrow a book for up to 30 days and track return dates.

| Folder | Stack | Hosted on |
|---|---|---|
| `gen-library-client-main` | React, Vite, Tailwind, Firebase Auth | Netlify (`netlify.toml`) |
| `gen-library-server-main` | Node, Express, MongoDB | Render (`render.yaml`) |

## Run locally

1. Copy `.env.example` to `.env` in both folders and fill in the values. For the client, set `VITE_API_URL=http://localhost:5000`.
2. In `gen-library-server-main`: `npm install`, then `npm start`.
3. In `gen-library-client-main`: `npm install`, then `npm run dev`.

## Checks

- Server: `npm test` runs the API against a temporary MongoDB. The first run downloads it (about 600 MB).
- Client: `npm run lint` and `npm run build`.

## How it works

- The client sends a Firebase ID token with each request and the server verifies it. Loans always belong to the account in the token.
- `ADMIN_EMAILS` on the server lists who can add, edit and delete books. Admins need a verified email, so sign in with Google. If it is empty, every signed-in user can add and edit, and nobody can delete.
- Borrowing checks and reduces stock in one database operation, so it can't go below zero.
