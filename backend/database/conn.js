const mongoose = require("mongoose");

// Read Environment Variables
require("dotenv").config();

// DB URL
const { DB_CONN_URL } = process.env;

// Establish Mongo DB Connection
const conn = async () => {

    try
    {
        await mongoose.connect(DB_CONN_URL);
        console.log("Connected Successfully to the Mongo DB for the Blog App");
    }
    catch (error)
    {
        console.log(error);
        throw new Error("Unable to connect to the database");
    }
};

module.exports = {
    conn
};