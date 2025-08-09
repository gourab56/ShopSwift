import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
  title: {
    type: String,
    required: [true, "Product title is required"],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: [true, "Product price is required"]
  },
  stock: {
    type: Number,
    default: 0
  },
  images: [
    {
      type: String 
    }
  ],
  rating: {
    type: Number,
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    default: "Uncategorized"
  },
  brand: {
    type: String,
    default: "Generic"
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, {
  timestamps: true
});

export const Product = mongoose.model("Product", productSchema);
