// server.js
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 4000;
const JWT_SECRET = process.env.JWT_SECRET || "devsecret_change_me";

app.use(cors());
app.use(express.json());

// DB
const db = new sqlite3.Database("./forms.db", (err) => {
  if (err) console.error("DB open error", err);
  else {
    console.log("Connected to SQLite.");
    db.run(`
      CREATE TABLE IF NOT EXISTS forms (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        message TEXT
      )
    `);
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstName TEXT NOT NULL,
        lastName  TEXT NOT NULL,
        email     TEXT UNIQUE NOT NULL,
        passwordHash TEXT NOT NULL,
        createdAt TEXT NOT NULL
      )
    `);
  }
});

// Root
app.get("/", (_req, res) => res.send("Forms API is running"));

// ===== AUTH =====
app.post("/api/auth/signup", (req, res) => {
  const { firstName, lastName, email, password } = req.body || {};
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const hash = bcrypt.hashSync(password, 10);
  const createdAt = new Date().toISOString();
  db.run(
    `INSERT INTO users (firstName,lastName,email,passwordHash,createdAt) VALUES (?,?,?,?,?)`,
    [firstName, lastName, email.toLowerCase(), hash, createdAt],
    function (err) {
      if (err) {
        if (String(err.message).includes("UNIQUE")) {
          return res.status(409).json({ error: "Email already registered" });
        }
        return res.status(500).json({ error: "Server error" });
      }
      return res.status(201).json({ message: "User created" });
    }
  );
});

app.post("/api/auth/signin", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Missing credentials" });
  db.get(`SELECT * FROM users WHERE email = ?`, [email.toLowerCase()], (err, row) => {
    if (err) return res.status(500).json({ error: "Server error" });
    if (!row) return res.status(401).json({ error: "Invalid email or password" });
    const ok = bcrypt.compareSync(password, row.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid email or password" });
    const token = jwt.sign({ id: row.id, email: row.email }, JWT_SECRET, { expiresIn: "7d" });
    return res.json({ token });
  });
});

// ===== FORMS =====
app.get("/forms", (_req, res) => {
  db.all(`SELECT * FROM forms`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/forms", (req, res) => {
  const { name, email, message } = req.body || {};
  db.run(
    `INSERT INTO forms (name,email,message) VALUES (?,?,?)`,
    [name, email, message],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, name, email, message });
    }
  );
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
