const express = require("express");
const auth = require("../middleware/auth");
const fakeDb = require("../fakeDb");
const router = express.Router();

router.get("/me", auth, (req, res) => {
  const user = fakeDb.findUserById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  const { password, ...rest } = user;
  res.json(rest);
});

router.put("/profile", auth, (req, res) => {
  const { phone, avatar, coverPhoto, musicUrl } = req.body;
  const user = fakeDb.findUserById(req.user.id);
  if (phone !== undefined) user.phone = phone;
  if (avatar) user.avatar = avatar;
  if (coverPhoto) user.coverPhoto = coverPhoto;
  if (musicUrl) user.musicUrl = musicUrl;
  fakeDb.updateUser(user);
  const { password, ...rest } = user;
  res.json(rest);
});

router.put("/purchase", auth, (req, res) => {
  const { productId } = req.body;
  const product = fakeDb.findProductById(productId);
  if (!product)
    return res.status(404).json({ message: "Sản phẩm không tồn tại" });
  const user = fakeDb.findUserById(req.user.id);
  if (user.balance < product.price)
    return res.status(400).json({ message: "Không đủ tiền" });
  user.balance -= product.price;
  user.purchaseHistory.push({
    productName: product.name,
    price: product.price,
    date: new Date(),
    downloadLink: product.downloadLink,
  });
  fakeDb.updateUser(user);
  const { password, ...rest } = user;
  res.json({ user: rest });
});

router.put("/balance/:username", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  const { username } = req.params;
  const { balance } = req.body;
  const user = fakeDb.findUserByUsername(username);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.balance = balance;
  fakeDb.updateUser(user);
  res.json({ message: "Updated" });
});

router.put("/verify/:username", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  const user = fakeDb.findUserByUsername(req.params.username);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.verified = !user.verified;
  fakeDb.updateUser(user);
  res.json({ verified: user.verified });
});

router.get("/all", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  const users = fakeDb.getAllUsers();
  res.json(users);
});

module.exports = router;
