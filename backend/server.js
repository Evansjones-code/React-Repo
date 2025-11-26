//
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const errorMiddleware = require("./middleware/errorMiddleware");
const productRoute = require("./routes/productRoute");

const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;
const FRONTEND = process.env.FRONTEND;

app.use(cors({ origin: "http://localhost:5173" })); // <== CORS enabled here
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes

app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello NODE API");
});

app.get("/blog", (req, res) => {
  res.send("Hello Blog, My name is Evans");
});

app.use(errorMiddleware);

mongoose
  .connect(MONGO_URL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Node API app is running on port ${PORT}`);
    });
    console.log("connected to MongoDB");
  })
  .catch((error) => {
    console.log(error);
  });
