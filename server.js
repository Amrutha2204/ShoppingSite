const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'yournewpassword', // your MySQL password
  database: 'shop'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ Connected to MySQL');
});

// POST - Register user
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(sql, [name, email, hashedPassword], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User registered successfully!' });
  });
});

// POST - Login user
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(401).json({ error: 'User not found' });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({ message: 'Login successful', user });
  });
});

// ✅ GET - Retrieve all users
app.get('/api/users', (req, res) => {
  const sql = 'SELECT id, name, email FROM users'; // don't return passwords!
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});
app.use(express.json());

app.post('/api/activity', (req, res) => {
  const { user_id, action, details } = req.body;

  const sql = 'INSERT INTO user_activity (user_id, action, details) VALUES (?, ?, ?)';
  db.query(sql, [user_id, action, details], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Activity logged' });
  });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
