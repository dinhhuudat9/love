const express = require("express");
const auth = require("../middleware/auth");
const fakeDb = require("../fakeDb");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(fakeDb.getAllProducts());
});

router.post("/", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  const { name, price, category, icon, desc, downloadLink, demoUrl } = req.body;
  const newProduct = {
    id: Date.now().toString(),
    name,
    price,
    category,
    icon,
    desc,
    downloadLink,
    demoUrl,
  };
  fakeDb.addProduct(newProduct);
  res.status(201).json(newProduct);
});

router.delete("/:id", auth, (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: "Forbidden" });
  fakeDb.deleteProductById(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
