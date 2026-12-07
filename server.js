const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let users = [
    { id: 1, name: "Jane Smith", gender: "Female", image: "jane.png" },
    { id: 2, name: "John Doe", gender: "Male", image: "john.png" }
];
let nextUserId = 3;

function findUserIndex(id) {
    return users.findIndex(user => user.id === id);
}

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.get("/api/users/randomuser", (req, res) => {
    if (users.length === 0) {
        return res.status(404).json({ message: "No users available." });
    }

    const randomIndex = Math.floor(Math.random() * users.length);
    res.json(users[randomIndex]);
});

app.get("/api/users/:id", (req, res) => {
    const index = findUserIndex(Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "User not found." });
    }
    res.json(users[index]);
});

app.post("/api/users", (req, res) => {
    const { name, gender, image } = req.body || {};
    if (typeof name !== "string" || !name.trim() || typeof gender !== "string" || !gender.trim()) {
        return res.status(400).json({ message: "Name and gender are required." });
    }

    const user = {
        id: nextUserId++,
        name: name.trim(),
        gender: gender.trim()
    };
    if (typeof image === "string" && image.trim()) {
        user.image = image.trim();
    }

    users.push(user);
    res.status(201).json(user);
});

app.patch("/api/users/:id", (req, res) => {
    const index = findUserIndex(Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "User not found." });
    }

    const changes = req.body || {};
    if (typeof changes.name === "string" && changes.name.trim()) {
        users[index].name = changes.name.trim();
    }
    if (typeof changes.gender === "string" && changes.gender.trim()) {
        users[index].gender = changes.gender.trim();
    }
    if (typeof changes.image === "string") {
        users[index].image = changes.image.trim();
    }

    res.json(users[index]);
});

app.delete("/api/users/:id", (req, res) => {
    const index = findUserIndex(Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "User not found." });
    }

    users.splice(index, 1);
    res.json({ message: "User deleted." });
});

app.get("/manage-user.html", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "manage-users.html"));
});

app.use(express.static(path.join(__dirname, "frontend")));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});