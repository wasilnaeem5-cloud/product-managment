const express = require("express");
const router = express.Router();

// temporary storage
let products = [];

// POST product
router.post("/", (req, res) => {
  const { name, price, image } = req.body;

  if (!name || !price || !image) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newProduct = { name, price, image };
  products.push(newProduct);

  res.status(201).json({
    message: "Product added",
    product: newProduct
  });
});

// GET products
router.get("/", (req, res) => {
  res.json(products);
});

module.exports = router;
