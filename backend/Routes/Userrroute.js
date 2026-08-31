const express = require("express");
const authMiddleware = require("../middleware/auth");
const { getProfile, loginuser, registeruser } = require("../Controller/userrctrl");

const userRouter = express.Router();

userRouter.post("/register", registeruser);
userRouter.post("/login", loginuser);
userRouter.get("/profile", authMiddleware, getProfile);

module.exports = userRouter;
