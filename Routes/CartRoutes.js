const express=require("express")
const { authMiddleware } = require("../Controller/authMiddleware")
const { addToCart, getCart } = require("../Controller/CartController")



const route=express.Router()
route.post("/addToCart",authMiddleware,addToCart)
route.get("/getCart",authMiddleware,getCart)


module.exports=route