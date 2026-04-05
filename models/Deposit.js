const mongoose = require("mongoose");

const DepositSchema = new mongoose.Schema({
  username: String,
  amount: Number,
  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
  transactionId: String,
});

module.exports = mongoose.model("Deposit", DepositSchema);
