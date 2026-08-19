const userrmodel = require('../model/userrmodel')


//add item to userr cart
const addtocart = async (req, res) => {
    try {
        const userId = req.params.id;
        let userdata = await userrmodel.findOne({ _id: userId });

        if (!userdata) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        let cartdata = userdata.cartData || {}; // Ensure cartData is initialized
 
        if (!cartdata[req.body.itemId]) {
            cartdata[req.body.itemId] = 1;
        } else {
            cartdata[req.body.itemId] += 1;
        }

        await userrmodel.findByIdAndUpdate(userId, { cartData: cartdata });
        res.json({ success: true, message: "Added to cart" });
    } catch (error) {
        console.error(error); // Log the error for debugging
        res.status(500).json({ success: false, message: "An error occurred" });
    }
};






const removefromcart = async (req, res) => {
    try {
      const userId = req.params.id;
      let userdata = await userrmodel.findOne({ _id: userId });
  
      if (!userdata) {
        return res.status(404).json({ success: false, message: "User not found" });
      }
  
      let cartdata = userdata.cartData || {}; // Ensure cartData is initialized
  
      if (cartdata[req.body.itemId] && cartdata[req.body.itemId] > 0) {
        cartdata[req.body.itemId] -= 1;
      }
  
      await userrmodel.findByIdAndUpdate(userId, { cartData: cartdata });
      res.json({ success: true, message: "Remove from cart" });
    } catch (error) {
      console.error(error); // Log the error for debugging
      res.status(500).json({ success: false, message: "An error occurred" });
    }
  };

const getcart = async (req,res)=>{

    try{

        const userId = req.params.id;
        let userdata = await userrmodel.findOne({ _id: userId });
        let cartdata = await userdata.cartData || {}; // Ensure cartData is initialized

        res.json({success:true,cartdata})

    }
    catch(error){
        res.status(500).json({success:false,message:"An error occurred"})
    }



}


module.exports = {addtocart,removefromcart,getcart}