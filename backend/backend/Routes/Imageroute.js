

const express = require('express');
// const { Imagectrl } = require('../controllers/ImageController');
const {Imagectrl, Listfood ,removefood} = require('../Controller/Imagectrl')
const secret = require('../middleware/Upload');
const Inrouter = express.Router();

// Adjusted to handle multiple images and additional fields
Inrouter.post('/image', secret.array('image', 4), Imagectrl);
Inrouter.get('/list', Listfood)
Inrouter.delete('/delete/:id', removefood)

module.exports = Inrouter;
