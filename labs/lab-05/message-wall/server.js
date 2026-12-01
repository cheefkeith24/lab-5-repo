const express = require('express');
const path = require('path');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;
const db = new Database(path.join(__dirname, 'messages.sqlite'));

db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Browser front end calls this route to load the newest messages.
app.get('/api/messages', (req, res) => {
  const messages = db.prepare(
    'SELECT id, name, body, created_at FROM messages ORDER BY id DESC LIMIT 100'
  ).all();
  res.json(messages);
});

// Validate untrusted browser input, then save it with a parameterized SQL query.
app.post('/api/messages', (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const body = typeof req.body.body === 'string' ? req.body.body.trim() : '';
  if (!name || name.length > 40 || !body || body.length > 500) {
    return res.status(400).json({ error: 'Name (1–40 characters) and message (1–500 characters) are required.' });
  }

  const result = db.prepare(
    'INSERT INTO messages (name, body) VALUES (?, ?)'
  ).run(name, body);
  const savedMessage = db.prepare(
    'SELECT id, name, body, created_at FROM messages WHERE id = ?'
  ).get(result.lastInsertRowid);
  res.status(201).json(savedMessage);
});

app.listen(PORT, () => {
  console.log(`Digital Message Wall is running at http://localhost:${PORT}`);
});
