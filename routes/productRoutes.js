const express = require("express");
const router = express.Router();
const { createProduct,getAllProducts } = require("../controllers/productController"); // Combined both 

router.post("/products", createProduct);     // Changed get to post
router.get("/products", getAllProducts);    // Removed all

module.exports = router;
