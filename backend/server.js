const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const USERS_FILE = "./users.json";

// Ensure file exists
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, "[]");
}

// ✅ SIGNUP
app.post("/signup", (req, res) => {
  const { name, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  const existingUser = users.find((u) => u.name === name);

  if (existingUser) return res.status(400).json({ message: "User already exists!" });

  users.push({ name, password });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.status(201).json({ message: "Signup successful!" });
});

// ✅ LOGIN
app.post("/login", (req, res) => {
  const { name, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  const user = users.find((u) => u.name === name && u.password === password);

  if (user) res.json({ message: `Welcome, ${name}! Access granted ✅` });
  else res.status(401).json({ message: "Invalid credentials ❌" });
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
