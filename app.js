const express = require("express");
const app = express();
const PORT = 3000;

// Serve static files from /public
app.use(express.static("public"));

// Load JSON data
const itemsData = require("./data/data.json");

// API route that returns JSON
app.get("/api/items", (req, res) => {
  res.json(itemsData);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
