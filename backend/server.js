

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config({ path: __dirname + "/.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/schemes", require("./routes/schemeRoutes"));

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Yojna Mitr Backend!");
});

const PORT = process.env.PORT || 5000;

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
