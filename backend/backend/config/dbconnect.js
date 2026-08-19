// const mongoose = require('mongoose');
// const dotenv = require('dotenv').config()

// const connection = ()=>{
//     mongoose.connect(process.env.MONGO_URL)
//     .then(() =>{
//         console.log('Connected to MongoDB');
//     })
//     .catch(() =>{
//         console.log('Error connecting to MongodB');
// })
// }
// connection()

const mongoose = require('mongoose');
require('dotenv').config();

const connection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB Atlas');
    } catch (error) {
        console.error('MongoDB connection error:');
        console.error(error.message);
    }
};

connection();