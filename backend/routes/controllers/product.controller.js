/*we want to chane this :
//get all the products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({}); //{} empty this mean give me tha all
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.log("error in fetching products", error.massage); //this help us for depuging
    res.status(500).json({ success: false, message: "server error" });
  }
});

and do it by call function this more good:

*/
import mongoose from "mongoose";
import Product from "../../models/product.model.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}); //{} empty this mean give me tha all
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.log("error in fetching products", error.massage); //this help us for depuging
    res.status(500).json({ success: false, message: "server error" });
  }
};

export const deleteProduct = async (req, res) => {
  //we want to get the id from the url (/api/products/:id)
  const { id } = req.params;
  //if this not the id :
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, massage: "invalid Product Id" });
  }
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, massage: "product deleted" });
  } catch (error) {
    console.log("error in deleting product", error.massage); //this help us for depuging
    res.status(500).json({ success: false, massage: "SERVER ERROR" });
  }
};

export const creatProduct = async (req, res) => {
  //get the product:
  const product = req.body; // the user will sent this data

  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ success: false, message: "please provide all fields" });
  }

  const newProduct = new Product(product);
  try {
    await newProduct.save(); //this to save the database
    //status(201)  :somthing created
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error in creat product :", error.message);
    res.status(500).json({ success: false, massage: "Server Error" }); //500 => Server Error
  }
  // now beacuse we dont have frontend we will work in postman
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const product = req.body;

  //if this not the id :
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, massage: "invalid Product Id" });
  }

  try {
    const updateProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res.status(200).json({ success: true, data: updateProduct });
  } catch (error) {
    res.status(500).json({ success: false, massage: "server error" });
  }
};
