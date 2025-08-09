import express from "express";
import {
  createOrUpdateReview,
  deleteReview,
  getReviewsForProduct
} from "../controllers/review.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = express.Router();


router.post("/", verifyJwt, createOrUpdateReview);  

router.delete("/:reviewId", verifyJwt, deleteReview); 

router.get("/product/:productId", getReviewsForProduct); 

export default router;
