const express =require("express");
const cors =require("cors");
const mongoose=require("mongoose");
require("dotenv").config();
const app=express();
const productroutes=require("./routes/productRoutes")
const categoryroutes=require("./routes/categoryroutes")

app.use(cors())
app.use(express.json())
app.use("/api/products",productroutes)
app.use("/api/categories",categoryroutes)



mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("mongodb connected")
})
.catch((err)=>{
    console.log(err)
})

app.get("/",(req,res)=>{
    res.send("backend working")
})

const port=5000

app.listen(port,()=>{
    console.log(`server running on ${port}`)
})