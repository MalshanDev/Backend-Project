import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import userRouter from "./routers/userRouter.js";
import productRouter from "./routers/productRouter.js";
import jwt from "jsonwebtoken";



const app = express();
app.use(bodyParser.json());

//ape middleware eka (Authorization part eka)
app.use(
  (req, res, next) => {
    const value = req.header("Authorization");
    if (value != null) {
      const token = value.replace("Bearer ", "");
      jwt.verify(
        token,
        "cbc-065",
        (err, decoded) => {
          if (decoded == null) {
            res.status(403).json({
              message: "Unauthorized" //token eka waradi ekak awoth decript ek denne na
            })
          } else {
            req.user = decoded
            next() //decript eka hriyata ewwoth request ek usertayawanawa
          }

        }) //decryp kirima
    } else {
      next();
    }
  }
)

const connectionString = "mongodb://nadeeshamalshan488_db_user:vithma123@ac-vjtv4n6-shard-00-00.sjo5txy.mongodb.net:27017,ac-vjtv4n6-shard-00-01.sjo5txy.mongodb.net:27017,ac-vjtv4n6-shard-00-02.sjo5txy.mongodb.net:27017/?ssl=true&replicaSet=atlas-go621m-shard-0&authSource=admin";
mongoose.connect(connectionString)
  .then(() => {
    console.log("Database connected.");
  })
  .catch(() => {
    console.log("Database connection failed:");
  });

//router eka connect karaganna one
app.use("/api/users", userRouter);
app.use("/api/products", productRouter);


app.listen(5000,
  (req, res) => {
    console.log("Server Started");
  }
);



