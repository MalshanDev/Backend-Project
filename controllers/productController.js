import Product from "../models/product.js";

export async function createProduct(req, res) {

    if (isAdmin(req)) {
        return res.status(401).json({
            message: "Access denide, Admin Only"
        });
    }

    const product = new Product(req.body)

    try {
        const response = await product.save(); //product eka save karagannawa

        res.json({
            message: "Product created successfully.",
            product: response
        })
    } catch (err) {
        res.json({
            message: "Failed to create product"
        })
    }
}