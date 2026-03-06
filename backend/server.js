//const express =require('express'); we can use another:
import express from "express"; // to use it ->package json : type:"module"
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.route.js";

dotenv.config(); /* THIS TO CONECT THE DATABASE and to do for exsample:
console.log(process.env.MONGO_URI);*/

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); //allows us to accept json data  in the body =>( req.body)

app.use("/api/products", productRoutes); // => use to product.route.js

app.listen(5000, () => {
  connectDB();
  console.log("server start at http://localhost:" + PORT);
});
