const express = require("express");
const auth = require("../middleware/auth");
const fakeDb = require("../fakeDb");
const router = express.Router();

router.post("/reward", auth, (req, res) => {
  const { amount, gameName } = req.body;
  const user = fakeDb.findUserById(req.user.id);
  user.balance += amount;
  fakeDb.updateUser(user);
  res.json({
    balance: user.balance,
    message: `Nhận thưởng ${amount}đ từ ${gameName}`,
  });
});

module.exports = router;
