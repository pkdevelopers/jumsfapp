const express = require("express");
const path = require("path");

const app = express();

// Serve static files from the "build" directory (React build output)
app.use(express.static(path.join(__dirname)));

// For any other routes, serve the index.html from the build folder
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Use port from environment or default to 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started on port:", PORT);
});