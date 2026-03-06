import mongoose from "mongoose";

//evrey proudect will have a name and price and image =>  and when you creat proudect timestamps=true
const produvtSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true /*
when you creat proudect timestamps=true  createdat and updatedat*/,
  }
);

//creat product modle(collection)  and this is the schema thats how must to look (produvtSchema)
const Product = mongoose.model("Product", produvtSchema);

export default Product; // to use in differnt files
