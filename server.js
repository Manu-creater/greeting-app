const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let username = "";

// First page
app.get("/", (req, res) => {
  res.send(`
    <h2>Welcome</h2>
    <form method="POST" action="/submit">
      <input type="text" name="name" placeholder="Enter your name" required>
      <button type="submit">Get Greeting</button>
    </form>
  `);
});

// POST request
app.post("/submit", (req, res) => {
  username = req.body.name;
  res.redirect("/greeting");
});

// GET request
app.get("/greeting", (req, res) => {
  res.send(`<h1>Hello, ${username}!</h1>`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});