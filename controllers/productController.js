import Product from "../models/product.js";
import { isAdmin} from "../controllers/userController.js"


export async function createProduct(req, res) {

    if (!isAdmin(req)) {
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

export async function getProduct(req, res) {
    try {

        if (isAdmin(req)) {
            const products = await Product.find();
            return res.json(products);
        } else {
            const products = await Product.find({ isAvailable: true });
            return res.json(products);
        }

    } catch (error) {
        console.error("Error fetching products: ", error);
        return res.status(500).json({
            message: "Failed to fetch products"
        })
    }
}

