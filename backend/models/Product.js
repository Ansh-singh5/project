const mongoose=require("mongoose")
const productSchema=new mongoose.Schema({
    name:{
        type:String,required:true,trim:true
    },
    description:{
        type:String
    },
    price:{
        type:Number,required:true,min:0
    },
    brand:{
        type:String,required:true,trim:true
    },
    category: {
        type: String,required:true,trim: true
    },
    stock:{
        type:Number,default:0,min:0
    },
    rating:{
        type:Number,default:0,max:5,min:0
    }
},{
    timestamps:true
})


productSchema.index({name:"text",description:"text",})
productSchema.index({category:1,})
productSchema.index({price:1})
productSchema.index({rating:-1})


module.exports=mongoose.model("Product",productSchema)