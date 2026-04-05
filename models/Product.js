const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  icon: String,
  desc: String,
  downloadLink: String,
  demoUrl: String,
});

module.exports = mongoose.model("Product", ProductSchema);
