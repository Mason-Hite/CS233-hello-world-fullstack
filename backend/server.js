const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL Connected');
});

app.get('/api/greeting', (req, res) => {
  db.query('SELECT message FROM greetings', (err, results) => {
    if (err) throw err;
    res.json({ message: results[0].message });
  });
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${process.env.PORT}`);
});