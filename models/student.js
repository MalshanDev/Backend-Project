import mongoose from "mongoose";

//schema eka create krla eka model ekakata convert krnwa
const studentSchema = new mongoose.Schema(
    {
        name: String,
        age: Number,
        email: String
    }
)

//model eka create krla eka export krnwa
const Student = mongoose.model("students", studentSchema)

export default Student;