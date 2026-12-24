import Product from "../models/product.js";

export async function createProduct(req, res) {
    const product = new Product(req.body)

    try {
        const response = await product.save(); //product eka save karagannawa

        res.json({
            message: "Product created successfully.",
            product: response
        })
    } catch (err) {

    }
}