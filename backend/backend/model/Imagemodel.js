


const mongoose = require('mongoose');

const imagemodelSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    category: String,
    images: [String]  // Array of image URLs
});

const Imagemodel = mongoose.model('Image', imagemodelSchema);
module.exports = Imagemodel;

