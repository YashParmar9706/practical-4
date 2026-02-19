const express = require("express");
const axios = require("axios");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Custom Logging Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Home Route
app.get("/", (req, res) => {
    res.send("Hello Open Source Lab 🚀");
});

// JSON Route
app.get("/api/info", (req, res) => {
    res.json({
        name: "NPM Lab",
        subject: "Open Source Technology",
        semester: "BE 6th Sem",
        timestamp: new Date()
    });
});

// Query Parameter Example
// Example: http://localhost:3000/api/greet?name=John
app.get("/api/greet", (req, res) => {
    const name = req.query.name || "Student";
    res.json({
        message: `Hello ${name}, welcome to Open Source Lab!`
    });
});

// POST Route Example
app.post("/api/data", (req, res) => {
    const receivedData = req.body;
    res.json({
        message: "Data received successfully",
        data: receivedData
    });
});

// Axios Demo Route with Error Handling
app.get("/api/user", async (req, res) => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch user data"
        });
    }
});

// 404 Route Handling
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
