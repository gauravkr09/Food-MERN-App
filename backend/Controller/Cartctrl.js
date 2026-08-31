const ImageModel = require("../model/Imagemodel");
const UserModel = require("../model/userrmodel");

const loadUser = async (userId) => UserModel.findById(userId);

const saveCart = async (user, cartData) => {
  user.cartData = cartData;
  user.markModified("cartData");
  await user.save();
};

const addToCart = async (req, res) => {
  try {
    const itemId = String(req.body.itemId || "");
    const item = await ImageModel.findById(itemId);
    if (!item || !item.available) {
      return res.status(404).json({ success: false, message: "Food item is unavailable" });
    }

    const user = await loadUser(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = { ...(user.cartData || {}) };
    cartData[itemId] = Number(cartData[itemId] || 0) + 1;
    await saveCart(user, cartData);

    return res.json({ success: true, message: "Added to cart", cartData });
  } catch (error) {
    console.error("Add to cart error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update cart" });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const itemId = String(req.body.itemId || "");
    const user = await loadUser(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = { ...(user.cartData || {}) };
    const nextQuantity = Number(cartData[itemId] || 0) - 1;
    if (nextQuantity > 0) {
      cartData[itemId] = nextQuantity;
    } else {
      delete cartData[itemId];
    }
    await saveCart(user, cartData);

    return res.json({ success: true, message: "Cart updated", cartData });
  } catch (error) {
    console.error("Remove from cart error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update cart" });
  }
};

const setCartQuantity = async (req, res) => {
  try {
    const itemId = String(req.body.itemId || "");
    const quantity = Number(req.body.quantity);
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 50) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a whole number between 0 and 50",
      });
    }

    const user = await loadUser(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    const cartData = { ...(user.cartData || {}) };
    if (quantity === 0) {
      delete cartData[itemId];
    } else {
      cartData[itemId] = quantity;
    }
    await saveCart(user, cartData);
    return res.json({ success: true, cartData });
  } catch (error) {
    console.error("Set cart quantity error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update cart" });
  }
};

const getCart = async (req, res) => {
  try {
    const user = await loadUser(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.json({ success: true, cartData: user.cartData || {} });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load cart" });
  }
};

const clearCart = async (req, res) => {
  try {
    const user = await loadUser(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    await saveCart(user, {});
    return res.json({ success: true, message: "Cart cleared", cartData: {} });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to clear cart" });
  }
};

module.exports = {
  addtocart: addToCart,
  clearcart: clearCart,
  getcart: getCart,
  removefromcart: removeFromCart,
  setcartquantity: setCartQuantity,
};
