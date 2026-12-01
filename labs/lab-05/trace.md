## DevTools Network Notes

Use Chrome DevTools → Network while posting a message, then fill in these observations:

- **Request method, URL, and status code:** [fill in]
- **Request body (what the browser sent):** [fill in]
- **Response body (what the server sent back):** [fill in]

## Code trace: posting a message

The line references below refer to the committed files in this app.

1. **Browser event and payload — `public/app.js`, lines 41–46.** The submit listener runs when the form is submitted. It prevents a full-page form navigation, shows a posting status, reads and trims the name and message, and creates a JSON payload.
2. **HTTP request — `public/app.js`, lines 47–52.** The handler calls `fetch('/api/messages', ...)` with method `POST`, the `Content-Type: application/json` header, and `JSON.stringify(payload)` as the request body. The browser sends the request to the same origin that served the page.
3. **Route and validation — `server.js`, lines 29–35.** Express parses JSON via the middleware at line 18, then the `POST /api/messages` route reads `req.body.name` and `req.body.body`, trims them, and checks that the name is 1–40 characters and the message is 1–500 characters. Invalid input receives HTTP 400 and a JSON error.
4. **Database write/read — `server.js`, lines 37–43.** A prepared statement runs `INSERT INTO messages (name, body) VALUES (?, ?)` with the name and message as bound values. The server then selects the inserted row by its generated ID with `SELECT id, name, body, created_at FROM messages WHERE id = ?`.
5. **Response — `server.js`, line 44.** The route returns the saved row as JSON with HTTP 201 Created. It includes the database ID, name, body, and timestamp.
6. **Browser update — `public/app.js`, lines 53–61.** The browser parses the JSON; if successful it creates and prepends a message card, clears the form and character counter, and displays a success message. `renderMessage` at lines 9–21 uses DOM text nodes/textContent for the name and body.

The initial wall load is separate: `loadMessages` in `public/app.js`, lines 23–37 sends `GET /api/messages`; the server route in `server.js`, lines 21–27 selects the newest 100 rows and returns them as JSON.
