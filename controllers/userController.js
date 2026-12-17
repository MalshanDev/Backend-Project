import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export function createUser(req, res) {

    const passwordHash = bcrypt.hashsync(req.body.password, 10);//1o kiyanne saltin round gana hash wena round gana

    const userData = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: passwordHash,
    }

    const user = new User(userData)

    user.save().then(
        () => {
            res.json({
                message: "User created successfully"
            })
        }
    )
        .catch(
            () => {
                res.json({
                    message: "Failed to create user"
                })
            }
        )
}

export function loginUser(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    User.findOne(
        {
            email: email
        }
    ).then(
        (user) => {
            if (user == null) {
                res.status(404).json({
                    message: "User Not Found"
                })
                rteurn;//function eka methanin ehat arun wena eka nawaththnna.
            } else {
                const isPasswordCorrect = bcrypt.comparesync(password, user.password);
                if (isPasswordCorrect) {

                    const token = jwt.sign({
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        role: user.role,
                        isBlocked: user.isBlocked,
                        isEmailVerified: user.isEmailVerified,
                        image: user.image
                    },
                    "cbc-065" //key eka
                    )

                    res.json({
                        token: token,
                        message: "Login Successfull"
                    })
                } else {
                    res.status(403).json({
                        message: "Incorrect Password."
                    })
                }
            }
        }
    )

}