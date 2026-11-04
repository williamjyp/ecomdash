
const mongoose = require('mongoose');

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB is Connected');
    }catch (err){
        console.error('MongoDB is Not Connected', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;