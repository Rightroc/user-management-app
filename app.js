const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

app.use(express.static("public"));

// Temporary database
let users = [];

// Root route
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// GET users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST user
app.post("/users", (req, res) => {

  const { name, email } = req.body;

  const newUser = {
    id: Date.now(),
    name,
    email
  };

  users.push(newUser);

  res.status(201).json(newUser);

});

app.put("/users/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const { name, email } = req.body;

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  user.name = name || user.name;
  user.email = email || user.email;

  res.json(user);

});

app.delete("/users/:id", (req, res) => {

  const id = parseInt(req.params.id);

  users = users.filter((u) => u.id !== id);

  res.json({
    message: "User deleted successfully"
  });

});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});