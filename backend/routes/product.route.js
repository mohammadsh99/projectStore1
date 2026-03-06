import express from "express";

import {
  creatProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "./controllers/product.controller.js";

const router = express.Router();

// to creat somthing we must to do :
router.post("/", creatProduct);

// delete prudect by id  :       // in server.js use  :app.use("/api/products",productRoutes);
//and this delete("/:id",..  ==>    "/api/products/:id"
//
router.delete("/:id", deleteProduct);

//get all the products
router.get("/", getProducts);

//if you update the all use"put" if you update somthing 1 or 2 .. use "patch"
//DOING UPDATE BY Id:
router.put("/:id", updateProduct);

export default router;
