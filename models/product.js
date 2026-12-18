import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        productId: {
            type: String,
            required: true,
            unique: true
        },

        name: {
            type: String,
            required: true
        },

        altNames: {
            type: [String],
            default: []
        },

        labelledPrice: {
            type: Number,
            required: true
        },

        price: {
            type: Numbers,
            required: true
        },

        images: {
            type: [String],
            default: ["/Default image.jpg"]
        },

        description: {
            trpe: String,
            required: true
        },

        stock: {
            type: Number,
            required: true,
            default: 0
        },

        idAvailable: {
            type: boolean,
            default: ture
        },

        category: {
            type: String,
            required: true,
            default: "cosmatics"
        }


    }
)

//model eka hadagannawa
const Product = mongoose.model("products" , productSchema);

export default Product;