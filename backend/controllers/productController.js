const Product = require("../models/Product.js")

const addProduct = async (req, res) => {
    try {
        const createdProduct = await Product.create(req.body)
        res.status(201).json(createdProduct)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id)
        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        res.status(200).json({
            message: "Product deleted successfully"
        })
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        res.status(200).json(updatedProduct)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}


const getProducts = async (req, res) => {
    try {
        const { search, category, sort, page = 1, limit = 10 } = req.query
        let filter = {}
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
            ]
        }
        if (category && category !== "All") {
            filter.category = category
        }
        let sortOption = {}

        if (sort === "Pricehightolow") {
            sortOption.price = -1
        }
        if (sort === "Pricelowtohigh") {
            sortOption.price = 1
        }
        if (sort === "Rating") {
            sortOption.rating = -1
        }
        if (sort === "Newest") {
            sortOption.createdAt = -1
        }
        const skip = (Number(page) - 1) * Number(limit)
        const totalProducts = await Product.countDocuments(filter)
        const products = await Product.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(Number(limit))

        res.status(200).json({
            products,
            totalProducts,
            totalPages: Math.ceil(totalProducts / Number(limit)),
            page: Number(page),
            limit: Number(limit),
        })
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

module.exports = { addProduct, getProducts,updateProduct,deleteProduct}