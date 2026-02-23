const express = require("express");
const router = express.Router();
const { createProduct, getProducts, updateProduct, deleteProduct } = require("../controllers/productController");



// CREATE + GET ALL
router.route("/")
    .post(createProduct)
    .get(getProducts);

// UPDATE + DELETE by ID
router.route("/:id")
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;