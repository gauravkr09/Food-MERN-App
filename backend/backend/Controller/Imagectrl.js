


const Imagemodel = require('../model/Imagemodel');
const path = require('path');

const IMG_URL = 'http://localhost:9000/static/';

const Imagectrl = async (req, res) => {
    try {
        // Check if files and additional fields are present
        if (!req.files || req.files.length === 0) {
            return res.status(400).send({ error: 'No images were uploaded' });
        }

        // Extract additional fields from request body
        const { name, price, description, category } = req.body;

        // Ensure all required fields are present
        if (!name || !price || !description || !category) {
            return res.status(400).send({ error: 'Missing required fields' });
        }

        // Map files to image URLs
        const imageUrls = req.files.map(file => IMG_URL + file.filename);

        // Save image URLs and additional fields to database
        await Imagemodel.create({
            name,
            price,
            description,
            category,
            images: imageUrls
        });

        res.status(200).json({ message: 'Images and details uploaded successfully' });
    } catch (error) {
        console.error('Error uploading images:', error);
        res.status(500).send({ error: 'Internal server error' });
    }
    console.log(req.body);

}

    const Listfood = async (req,res) =>{
        try{
            const food = await Imagemodel.find({})
            res.json({success:true, data:food})

        } catch (error){
            console.log(error);
            res.json({success:false,message:"error"})
            

        }
    
};


//remove 
const removefood = async (req,res)=>{
    try {
        const productId = req.params.id; // Get the id from the URL parameter
        const product = await Imagemodel.findByIdAndDelete(productId);
        if (!product) {
          res.json({ success: false, message: "Product not found" });
          return;
        }
        res.json({ success: true, message: "Product removed" });
      } catch (error) {
        console.error(error); // Log any errors that occur
        res.json({ success: false, message: "Error" });
      }

}

module.exports = { Imagectrl, Listfood, removefood };

