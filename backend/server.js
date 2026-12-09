const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database(process.env.DB_PATH || './expenses.db');

db.run(`
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    amount REAL NOT NULL,
    date TEXT NOT NULL,
    payment_mode TEXT NOT NULL
  )
`);

app.get('/api/expenses', (req, res) => {
  db.all('SELECT * FROM expenses ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/expenses', (req, res) => {
  const { title, category, amount, date, payment_mode } = req.body;
  const sql = 'INSERT INTO expenses (title, category, amount, date, payment_mode) VALUES (?, ?, ?, ?, ?)';
  db.run(sql, [title, category, amount, date, payment_mode], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, title, category, amount, date, payment_mode });
  });
});

app.put('/api/expenses/:id', (req, res) => {
  const { title, category, amount, date, payment_mode } = req.body;
  const sql = 'UPDATE expenses SET title = ?, category = ?, amount = ?, date = ?, payment_mode = ? WHERE id = ?';
  db.run(sql, [title, category, amount, date, payment_mode, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

app.delete('/api/expenses/:id', (req, res) => {
  db.run('DELETE FROM expenses WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});