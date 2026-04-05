const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fakeDb = require("../fakeDb");
const router = express.Router();

// Đăng ký
router.post("/register", async (req, res) => {
  const { username, password, email, phone } = req.body;
  const existing = fakeDb.findUserByUsername(username);
  if (existing) return res.status(400).json({ message: "Username exists" });
  const hashed = bcrypt.hashSync(password, 10);
  const newUser = {
    id: Date.now().toString(),
    username,
    password: hashed,
    email,
    phone: phone || "",
    balance: 2000,
    purchaseHistory: [],
    isAdmin: false,
    registeredDate: new Date().toISOString(),
    avatar: `https://ui-avatars.com/api/?background=ff88bb&color=fff&rounded=true&size=100&fontsize=0.33&bold=true&name=${encodeURIComponent(username)}`,
    coverPhoto:
      "https://via.placeholder.com/900x200/1e1b3a/ff88bb?text=Cover+Image",
    verified: false,
    musicUrl: "",
  };
  fakeDb.addUser(newUser);
  res.status(201).json({ message: "Registered successfully" });
});

// Đăng nhập
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = fakeDb.findUserByUsername(username);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const match = bcrypt.compareSync(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign(
    { id: user.id, username: user.username, isAdmin: user.isAdmin },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );
  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword });
});

// Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

module.exports = router;
