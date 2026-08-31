const express = require("express");
const {
  cancelOrder,
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  verifyPayment,
} = require("../Controller/Orderctrl");
const adminMiddleware = require("../middleware/admin");
const authMiddleware = require("../middleware/auth");

const orderRouter = express.Router();

orderRouter.use(authMiddleware);
orderRouter.post("/", createOrder);
orderRouter.get("/mine", getUserOrders);
orderRouter.post("/verify", verifyPayment);
orderRouter.patch("/:id/cancel", cancelOrder);
orderRouter.get("/all", adminMiddleware, getAllOrders);
orderRouter.patch("/:id/status", adminMiddleware, updateOrderStatus);

module.exports = orderRouter;
