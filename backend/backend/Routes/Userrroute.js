const express = require("express")
const {registeruser, loginuser} = require("../Controller/userrctrl")


const userrouter = express.Router()

userrouter.post ("/userregister", registeruser)
userrouter.post ("/userlogin", loginuser)

module.exports = userrouter;