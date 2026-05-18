// Import Dependencies
const express = require("express");
const cors = require("cors");

// Allow Environment Variables
require("dotenv").config();

// Import DB Conn
const { conn } = require("./database/conn");

// Environment Variables
const { PORT, HOST } = process.env;

// Initialize Server
console.log("Blog Rest API Initialized");

// Create Express App
const app = express();

// Connect the DB
conn();

// Configure CORS
app.use(cors());

// Create Routes

// Convert Body to JSON Readable Format
app.use(express.json());

// Start Out Express Server
app.listen(PORT, HOST, () => {
    console.log(`Server is up and running on ${HOST}:${PORT}`);
});
