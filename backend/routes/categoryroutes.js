const express = require("express")
const router = express.Router()
const { createcategory, getCategories } = require("../controllers/categorycontroller")

router.post("/", createcategory)
router.get("/", getCategories)

module.exports = router