require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");


const app = express();

app.use(cors());
app.use(express.json());

// Test backend
app.get("/", (req, res) => {
  res.send("Kalaiarasi Portfolio Backend is Running!");
});

// Contact form API
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all fields."
    });
  }

  const sql = `
    INSERT INTO contacts (name, email, message)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.log("Database error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Unable to save your message."
      });
    }

    res.status(201).json({
      success: true,
      message: "Your message was sent successfully!"
    });
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
