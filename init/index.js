const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
}

main()
    .then(() => {
        console.log("connection is successfully established");
        initdb();
    })
    .catch((err) => {
        console.log(err);
    });

const initdb = async () => {
    try {
        // Deletes all old listings
        await Listing.deleteMany({});

        // Correctly adds the owner to each new listing
        initdata.data = initdata.data.map((obj) => ({
            ...obj,
            owner: "68b6a51f1a075c7b442f020c", // Your user ID
        }));

        // Inserts the new data with owners
        await Listing.insertMany(initdata.data);
        console.log("data was initialized");

    } catch (err) {
        console.error("Error initializing data:", err);
    } finally {
        mongoose.connection.close();
    }
};