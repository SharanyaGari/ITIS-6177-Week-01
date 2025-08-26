const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express.js 🚀");
});

app.listen(3000, () => {
  console.log("Express server running at http://localhost:3000");
});