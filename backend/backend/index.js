

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dbconnect = require('./config/dbconnect'); // Make sure this file exists
// Ensure this file exists and is correctly named
const dotenv = require("dotenv").config()





const Inrouter = require('./Routes/Imageroute')
const userrouter = require("./Routes/Userrroute");
const cart = require('./Routes/cartroute');

const PORT = 9000;
const app = express();

app.use(express.json());
app.use(cors({
    origin: ['http://localhost:5173','http://localhost:3000'],
    credentials: true
}));


app.use('/api', Inrouter);
app.use('/user' , userrouter)
app.use('/cart', cart)


// Serve static files
app.use('/static', express.static('uploads'));

app.get('/', (req, res) => {
    res.send('Anshuuu');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
