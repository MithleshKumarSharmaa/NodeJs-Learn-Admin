const mongoose = require('mongoose');

function connectToDB() {
    try {
        mongoose.connect(process.env.MONGO_URI).then(() => {
            console.log("Connected to DB");
        });
    } catch (error) {
        console.log("Disconnected to DB", error.message);
        console.error("Disconnected to DB", error.message);
    }

}

module.exports = connectToDB;