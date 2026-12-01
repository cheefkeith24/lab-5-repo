# Digital Message Wall

A small three-layer web app for posting a name and short message.

## The three layers

1. **Browser front end** (`public/index.html`, `public/styles.css`, and `public/app.js`): presents the form and wall, sends JSON requests with `fetch`, and renders returned messages. Text is assigned with `textContent` so a submitted message is displayed as text, not executable HTML.
2. **Express server/API** (`server.js`): serves the browser files and provides `GET /api/messages` and `POST /api/messages`. The server validates input; browser-side limits are only a convenience and must not be trusted as security checks.
3. **SQLite database** (`messages.sqlite`, created on first run): stores messages in a local table. Parameterized SQL keeps submitted text separate from SQL instructions. The database file is created in this app directory and is not committed.

This is a learning/demo app. A production deployment needs persistent database hosting and additional controls such as authentication, rate limiting, moderation, and backups.

## Run locally

From the repository root, run:

```sh
cd labs/lab-05/message-wall
npm install
npm start
```

Then open <http://localhost:3000>. Stop the server with Ctrl+C. Node.js 18 or newer is required. `better-sqlite3` is a native dependency; if installation fails, install the build tools required by that package for your operating system.

## API

- `GET /api/messages` returns up to the latest 100 messages as a JSON array.
- `POST /api/messages` accepts `{"name":"…","body":"…"}` and returns the saved row with HTTP 201. Invalid or out-of-range values receive HTTP 400.
