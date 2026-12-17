import Student from "../models/student.js";

//function ekaka create krla eka export krgannawa
//eka .js file ekkata thiyenna puluwan eka default export ekak witharai
// e nisa eka file ekakin export godak thiyanawanam nikam export dala export karanna.
//mehema export krama import karana widiya tikak wenas,
//import {getStudents} from "./studentController.js" kiyala import krnna one

export function getStudents(req, res) {
    Student.find().then(
        (students) => {
            res.json(students)
        }
    ).catch(
        () => {
            res.json(
                {
                    message: "Failed to fetch Students"
                }
            )
        }
    )
}

// export async function getStudent(req, res) {
//     try {
//         const students = await Student.find()
//         res.json(students);
//     } catch (error) {
//         res.status(500).json({
//             message: "Faild to fetch students",
//             error: error.message
//         });
//     }
// }




const student = new Student(
    {
        name: req.body.name,
        age: req.body.age,
        email: req.body.email
    }
);

student.save().then(
    () => {
        console.log("Student save Successfully.")
    }
).catch(
    () => {
        console.log("Saving unsuccessfull.")
    }
)
