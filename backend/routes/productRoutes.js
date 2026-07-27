const express = require("express");
const router = express.Router();

const { addProduct, getProducts, updateProduct, deleteProduct } = require("../controllers/productController");
const validateProduct = require("../validations/productValidation");
const { validationResult } = require("express-validator");

const checkValidation=(req,res,next)=>{
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors:errors.array(),
        })
    }
    next()
}

router.put("/:id",validateProduct,checkValidation,updateProduct)
router.post("/",validateProduct,checkValidation,addProduct)
router.get("/", getProducts)
router.delete("/:id",deleteProduct)
module.exports = router