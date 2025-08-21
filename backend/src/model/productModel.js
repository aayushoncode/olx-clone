import mongoose from "mongoose";
// Define the Mongoose schema for a product listing
const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  condition: {
    type: String,
    required: true,
    enum:["used","new","likeNew"]
  },
  location: {
    type: String,
    required: true,
  },
  images: {
    type: [String], // Array of image URLs from Cloudinary
    required: true,
  },
  postedDate: {
    type: Date,
    default: Date.now,
  },
  views: {
    type: Number,
    default: 0,
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  discount : {
    type: Number,
    default : 0
  }
});

 export const ProductModel = mongoose.model('Product', productSchema);
