const Stripe = require("stripe");
const ImageModel = require("../model/Imagemodel");
const OrderModel = require("../model/Ordermodel");
const UserModel = require("../model/userrmodel");
const {
  getMissingAddressFields,
  isValidEmail,
  normalizeAddress,
} = require("../utils/orderHelpers");

const deliveryFeeAmount = 69;
const validStatuses = [
  "Awaiting Payment",
  "Food Processing",
  "Out for delivery",
  "Delivered",
  "Cancelled",
];

const createOrder = async (req, res) => {
  let createdOrder = null;
  try {
    const address = normalizeAddress(req.body.address);
    const missingFields = getMissingAddressFields(address);
    if (missingFields.length) {
      return res.status(400).json({
        success: false,
        message: "Complete all delivery information fields",
        fields: missingFields,
      });
    }
    if (!isValidEmail(address.email)) {
      return res.status(400).json({ success: false, message: "Enter a valid email address" });
    }

    const paymentMethod = String(req.body.paymentMethod || "COD").toUpperCase();
    if (!["COD", "ONLINE"].includes(paymentMethod)) {
      return res.status(400).json({ success: false, message: "Select a valid payment method" });
    }
    if (paymentMethod === "ONLINE" && !process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({
        success: false,
        message: "Online payment is not configured. Please choose Cash on Delivery.",
      });
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartEntries = Object.entries(user.cartData || {}).filter(
      ([, quantity]) => Number(quantity) > 0
    );
    if (!cartEntries.length) {
      return res.status(400).json({ success: false, message: "Your cart is empty" });
    }

    const foodIds = cartEntries.map(([foodId]) => foodId);
    const foods = await ImageModel.find({ _id: { $in: foodIds }, available: true });
    const foodMap = new Map(foods.map((food) => [food._id.toString(), food]));
    const items = cartEntries
      .map(([foodId, quantity]) => {
        const food = foodMap.get(foodId);
        if (!food) return null;
        return {
          foodId: food._id,
          name: food.name,
          price: food.price,
          quantity: Number(quantity),
          image: food.images && food.images.length ? food.images[0] : "",
        };
      })
      .filter(Boolean);

    if (!items.length) {
      return res.status(400).json({
        success: false,
        message: "The items in your cart are no longer available",
      });
    }

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const requestedPromoCode = String(req.body.promoCode || "").trim().toUpperCase();
    const promoCode = requestedPromoCode === "RASOII10" ? requestedPromoCode : "";
    const discount = promoCode ? Math.round(subtotal * 0.1) : 0;
    const deliveryFee = subtotal > 0 ? deliveryFeeAmount : 0;
    const amount = Math.max(0, subtotal - discount + deliveryFee);

    createdOrder = await OrderModel.create({
      userId: req.user.id,
      items,
      address,
      subtotal,
      discount,
      promoCode,
      deliveryFee,
      amount,
      paymentMethod,
      status: paymentMethod === "ONLINE" ? "Awaiting Payment" : "Food Processing",
    });

    let sessionUrl = "";
    if (paymentMethod === "ONLINE") {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const currency = String(process.env.STRIPE_CURRENCY || "inr").toLowerCase();
      const lineItems = items.map((item) => ({
        price_data: {
          currency,
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      }));
      if (deliveryFee > 0) {
        lineItems.push({
          price_data: {
            currency,
            product_data: { name: "Delivery fee" },
            unit_amount: Math.round(deliveryFee * 100),
          },
          quantity: 1,
        });
      }

      const clientUrl = String(process.env.CLIENT_URL || "http://localhost:5173").replace(/\/$/, "");
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: lineItems,
        customer_email: address.email,
        metadata: { orderId: createdOrder._id.toString(), userId: req.user.id },
        success_url:
          clientUrl +
          "/payment-success?orderId=" +
          createdOrder._id +
          "&sessionId={CHECKOUT_SESSION_ID}",
        cancel_url: clientUrl + "/my-orders?payment=cancelled",
      });
      createdOrder.stripeSessionId = session.id;
      await createdOrder.save();
      sessionUrl = session.url;
    }

    user.cartData = {};
    user.markModified("cartData");
    await user.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: createdOrder,
      sessionUrl,
    });
  } catch (error) {
    if (createdOrder && createdOrder.paymentMethod === "ONLINE" && !createdOrder.stripeSessionId) {
      await OrderModel.findByIdAndDelete(createdOrder._id).catch(() => undefined);
    }
    console.error("Create order error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to place your order" });
  }
};

const verifyPayment = async (req, res) => {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({ success: false, message: "Online payment is not configured" });
    }
    const order = await OrderModel.findOne({
      _id: req.body.orderId,
      userId: req.user.id,
    });
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    if (order.payment) {
      return res.json({ success: true, message: "Payment already verified", order });
    }
    if (!req.body.sessionId || order.stripeSessionId !== req.body.sessionId) {
      return res.status(400).json({ success: false, message: "Invalid payment session" });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(req.body.sessionId);
    if (session.payment_status !== "paid") {
      return res.status(400).json({ success: false, message: "Payment is not complete" });
    }
    order.payment = true;
    order.status = "Food Processing";
    await order.save();
    return res.json({ success: true, message: "Payment verified", order });
  } catch (error) {
    console.error("Payment verification error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to verify payment" });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load orders" });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find({}).sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load orders" });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const status = String(req.body.status || "");
    if (!validStatuses.includes(status) || status === "Awaiting Payment") {
      return res.status(400).json({ success: false, message: "Invalid order status" });
    }
    const existingOrder = await OrderModel.findById(req.params.id);
    if (
      existingOrder &&
      status === "Cancelled" &&
      existingOrder.paymentMethod === "ONLINE" &&
      existingOrder.payment
    ) {
      return res.status(400).json({
        success: false,
        message: "Refund the online payment before cancelling this order",
      });
    }
    const order = existingOrder
      ? await OrderModel.findByIdAndUpdate(
          req.params.id,
          { status },
          { new: true, runValidators: true }
        )
      : null;
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    return res.json({ success: true, message: "Order status updated", data: order });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to update order" });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const order = await OrderModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    if (!["Awaiting Payment", "Food Processing"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: "This order can no longer be cancelled",
      });
    }
    if (order.paymentMethod === "ONLINE" && order.payment) {
      return res.status(400).json({
        success: false,
        message: "Contact support to cancel and refund a paid online order",
      });
    }
    if (
      order.status === "Awaiting Payment" &&
      order.stripeSessionId &&
      process.env.STRIPE_SECRET_KEY
    ) {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      await stripe.checkout.sessions.expire(order.stripeSessionId).catch(() => undefined);
    }
    order.status = "Cancelled";
    await order.save();
    return res.json({ success: true, message: "Order cancelled", data: order });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to cancel order" });
  }
};

module.exports = {
  cancelOrder,
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  verifyPayment,
};
