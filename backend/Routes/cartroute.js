const express = require("express");
const {
  addtocart,
  clearcart,
  getcart,
  removefromcart,
  setcartquantity,
} = require("../Controller/Cartctrl");
const authMiddleware = require("../middleware/auth");

const cartRouter = express.Router();

cartRouter.use(authMiddleware);
cartRouter.get("/", getcart);
cartRouter.post("/add", addtocart);
cartRouter.post("/remove", removefromcart);
cartRouter.put("/", setcartquantity);
cartRouter.delete("/", clearcart);

module.exports = cartRouter;
