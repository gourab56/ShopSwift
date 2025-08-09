import asyncHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import ApiResponse from "../utils/Apiresponse.js";
import { Category } from "../models/category.models.js";

//  Create Category
 const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if (!name?.trim()) {
    throw new ApiError(400, "Category name is required");
  }

  const existing = await Category.findOne({ name: name.trim() });
  if (existing) {
    throw new ApiError(409, "Category already exists");
  }

  const category = await Category.create({ name: name.trim(), description });

  res.status(201).json(new ApiResponse(201, category, "Category created successfully"));
});
//update category
 const updateCategory = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;
  const { name, description } = req.body;

  const category = await Category.findById(categoryId);
  if (!category) throw new ApiError(404, "Category not found");

  if (name) category.name = name.trim();
  if (description) category.description = description;

  await category.save();

  res.status(200).json(new ApiResponse(200, category, "Category updated"));
});
//delete category
 const deleteCategory = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;

  const category = await Category.findById(categoryId);
  if (!category) throw new ApiError(404, "Category not found");

  await category.deleteOne();

  res.status(200).json(new ApiResponse(200, {}, "Category deleted"));
});
//get all categories
const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find();
  res.status(200).json(new ApiResponse(200, categories, "All categories"));
});
export{
    createCategory,
    updateCategory,
    deleteCategory,
    getAllCategories
}