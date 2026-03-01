require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());

async function dbConnection(){            // Changed .then to async/await
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected");
  } catch (error) {
    console.log(error);
  }
}
dbConnection();

app.use("/api", productRoutes);

app.listen(3000, () => console.log("Server Running"));
