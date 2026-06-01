const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Atlas Connection
const db =
  "mongodb+srv://admin:admin123@edumeetcluster.2rqufjz.mongodb.net/grocery-webapp?retryWrites=true&w=majority";

mongoose
  .connect(db)
  .then(() => {
    console.log("Connection successful");
  })
  .catch((err) => {
    console.log("No connection:", err);
  });

// Home Route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Products API
app.get("/products", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Rice",
      price: 50,
    },
    {
      id: 2,
      name: "Milk",
      price: 30,
    },
  ]);
});

// Add Category API
app.post("/add-category", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    success: true,
    message: "Category Added Successfully ✅",
  });
});

// Add Products API
app.post("/add-products", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    success: true,
    message: "Product Added Successfully ✅",
  });
});

// Register API
app.post("/register", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    success: true,
    message: "Registered Successfully!",
  });
});

// Login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  res.status(200).json({
    jwtToken: "sample-token",
    user: {
      _id: "123456",
      firstname: "Prasanna",
      lastname: "Kumari",
      email: email,
    },
  });
});

// Users API
app.get("/users", (req, res) => {
  res.json([
    {
      _id: "123456",
      firstname: "Prasanna",
      lastname: "Kumari",
      email: "prasannatest123@gmail.com",
    },
  ]);
});

// Start Server
app.listen(5100, () => {
  console.log("Server running at http://localhost:5100");
});