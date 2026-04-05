const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: "" },
  balance: { type: Number, default: 2000 },
  purchaseHistory: [
    {
      productName: String,
      price: Number,
      date: Date,
      downloadLink: String,
    },
  ],
  isAdmin: { type: Boolean, default: false },
  registeredDate: { type: Date, default: Date.now },
  avatar: { type: String, default: "" },
  coverPhoto: { type: String, default: "" },
  verified: { type: Boolean, default: false },
  musicUrl: { type: String, default: "" },
});

module.exports = mongoose.model("User", UserSchema);
