const express = require("express");
const auth = require("../middleware/auth");
const fakeDb = require("../fakeDb");
const router = express.Router();

router.post("/", auth, (req, res) => {
  const { amount } = req.body;
  const transactionId = `DEP_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const deposit = {
    id: Date.now().toString(),
    username: req.user.username,
    amount,
    transactionId,
    status: "pending",
    createdAt: new Date(),
  };
  fakeDb.addDeposit(deposit);
  res.json({ transactionId, message: "Yêu cầu đã gửi" });
});

router.get("/pending", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  const pending = fakeDb.getDeposits().filter((d) => d.status === "pending");
  res.json(pending);
});

router.post("/confirm/:id", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  const deposit = fakeDb.findDepositById(req.params.id);
  if (!deposit || deposit.status !== "pending")
    return res.status(400).json({ message: "Invalid" });
  const user = fakeDb.findUserByUsername(deposit.username);
  if (user) {
    user.balance += deposit.amount;
    fakeDb.updateUser(user);
  }
  deposit.status = "completed";
  fakeDb.updateDeposit(deposit.id, deposit);
  res.json({ message: "Confirmed" });
});

module.exports = router;
