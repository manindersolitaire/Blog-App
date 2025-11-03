const mongoose = require('mongoose');

const colors = require('colors');

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected to Mongodb Database ${mongoose.connection.host}`.green.bold);
    }
    catch(error){
        console.error(`Error connecting to MongoDB: ${error.message}`.red.bold);
        process.exit(1);
    }
}

module.exports = connectDB;