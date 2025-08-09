import asynHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import { Product } from "../models/product.models.js";
import fs from "fs";
import Apiresponse from "../utils/Apiresponse.js";

// Create product
const createProduct = asynHandler(async (req, res) => {
  const { title, description, price, category, brand, stock } = req.body;
  if (!title || !price || !stock) {
    throw new ApiError(400, "title price and stock are required");
  }
  const files = req.files || [];
  const images = files.map((file) => `/public/temp/${file.filename}`);
  const product = await Product.create({
    title,
    description,
    price,
    category,
    brand,
    stock,
    images,
    user: req.user._id
  });
  res.status(201).json(new Apiresponse(201, product, "product create successful"));
});

// Get all products
const getAllProduct = asynHandler(async (req, res) => {
  const products = await Product.find().populate("user", "fullname email");
  res.status(200).json(new Apiresponse(200, products, "all product fetch"));
});

// Get single product
const getSingleProduct = asynHandler(async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }
  res.status(200).json(new Apiresponse(200, product, "single product find"));
});

// Update product
const updateProduct = asynHandler(async (req, res) => {
  const { productId } = req.params;
  const { title, description, price, category, brand, stock } = req.body;
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }
  product.set({
    title: title ?? product.title,
    description: description ?? product.description,
    price: price ?? product.price,
    category: category ?? product.category,
    brand: brand ?? product.brand,
    stock: stock ?? product.stock,
  });
  await product.save();
  res.status(200).json(new Apiresponse(200, product, "updated successfully"));
});

// Delete product
const deleteProduct = asynHandler(async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }
  // Delete images from public/temp
  for (const image of product.images) {
    try {
      const fullpath = `${image}`;
      fs.unlinkSync(fullpath);
    } catch (err) {
      console.log("image not found", err);
    }
  }
  await product.deleteOne();
  res.status(200).json(new Apiresponse(200, {}, "product deleted successfully"));
});

export {
  deleteProduct,
  getAllProduct,
  getSingleProduct,
  updateProduct,
  createProduct
};