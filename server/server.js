
const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());

const frontendPath = "C:/Users/jayes/hotspot-app/client/dist";

// Serve React frontend
app.use(express.static(frontendPath));

let submissions = [];

// Receive form data
app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    submissions.push({
        name,
        email,
        date: new Date().toLocaleString()
    });

    console.log("New submission:", name, email);

    res.json({
        message: "Form submitted successfully!"
    });
});

// View submissions
app.get("/submissions", (req, res) => {
    res.json(submissions);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log("HOTSPOT SERVER STARTED");
    console.log("Local: http://localhost:5000");
});
