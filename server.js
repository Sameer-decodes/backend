const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "good_morning_db",
  password: "sampost",
  port: 5432,
});

app.post("/api/user", (req, res) => {
  const name = req.body.name;
  const phone = req.body.phone;
  const email = req.body.email;

  pool.query(
    "INSERT INTO users (name, phone, email) VALUES ($1,$2,$3)",
    [name, phone, email]
  );

  res.send("Saved");
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
