import express from "express";
import {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories
} from "../controllers/category.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = express.Router();


router.post("/", verifyJwt, createCategory);


router.get("/", getAllCategories);


router.put("/:categoryId", verifyJwt, updateCategory);


router.delete("/:categoryId", verifyJwt, deleteCategory);

export default router;
