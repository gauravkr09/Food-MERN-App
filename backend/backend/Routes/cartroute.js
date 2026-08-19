const express = require("express")


const {addtocart,removefromcart ,getcart} = require('../Controller/Cartctrl')
const authmiddleware = require('../middleware/auth')

const cart = express.Router();

cart.post('/add/:id',authmiddleware, addtocart)
cart.post('/remove/:id',authmiddleware, removefromcart)
cart.post('/get/:id', getcart)
module.exports = cart

