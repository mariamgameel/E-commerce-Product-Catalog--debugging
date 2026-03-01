const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,         // Changed String to Number
    required: true,
  },
  category: {
    type: String,
    default: "General",
  },
});

module.exports = mongoose.model("Product", productSchema);
