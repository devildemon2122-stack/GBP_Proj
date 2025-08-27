const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database connection
const pool = new Pool({
  user: "gbpuser",
  host: "localhost",
  database: "gbpdb",
  password: "gbppassword",
  port: 5432,
});

// Test API
app.get("/", (req, res) => {
  res.send("Backend running...");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
