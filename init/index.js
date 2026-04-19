const mongoose = require('mongoose');
const initdata = require('./data.js');
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("connected to DB");
    await initDB();
}

main().catch((err) => {
    console.log(err);
});

const initDB = async () => {
    await Listing.deleteMany({});
    
    const updatedData = initdata.data.map((obj) => ({
        ...obj,
        owner: new mongoose.Types.ObjectId('69de2c5bf5fbd3196dfc38fa')
    }));

    await Listing.insertMany(updatedData);
    console.log("Data initialized");
};