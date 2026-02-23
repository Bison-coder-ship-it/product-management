const Product = require("../models/Product")


const createProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock, } = req.body;
        const newProduct = await Product.create({
             name,
             price,
             description,
             category,
            stock,
        });

        if (newProduct) return res.status(200).json({msg : "Product Crreated successfully"});
    } catch (error) {
        return res.status(400).json({ msg: "server side error ", error });
        
    }
}


const getProducts = async (req, res) => {
    try {
        const getProducts = await Product.find();
        if (!getProducts) return res.status(400).json({ msg: "Not Found Product" });
        return res.status(200).json(getProducts);
    } catch (error) {
        return res.status(400).json(error);
        
    }
}



const updateProduct = async (req, res) => {
    try {
        const productupdate = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (productupdate) return res.status(200).json({ msg: "Prdoduct updated successfully" });
    } catch (error) {
        return res.status(400).json({ msg: "server side error ", error });
    }
    
};


const deleteProduct = async (req, res) => {
    try {
        const deleteProducts = await Product.findByIdAndDelete(
            req.params.id,
            req.body,
        );

        if (deleteProducts) return res.status(200).json({ msg: "Product deleted successfully" });
    } catch (error) {
        return res.status(400).json({ msg: "sever side error", error });
        
    }
};


module.exports = { createProduct, getProducts, updateProduct, deleteProduct };

