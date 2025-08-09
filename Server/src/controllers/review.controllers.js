import asyncHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import ApiResponse from "../utils/Apiresponse.js";
import { Review } from "../models/review.models.js";
import { Product } from "../models/product.models.js";

// Helper: Recalculate rating
const updateProductRating = async (productId) => {
  const reviews = await Review.find({ product: productId });

  const totalReviews = reviews.length;
  const avgRating =
    totalReviews === 0 ? 0 : reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews;

  await Product.findByIdAndUpdate(productId, {
    rating: avgRating,
    numReviews: totalReviews
  });
};

//  Create or Update Review
export const createOrUpdateReview = asyncHandler(async (req, res) => {
  const { productId, rating, comment } = req.body;

  if (!rating || rating < 1 || rating > 5) {
    throw new ApiError(400, "Rating must be between 1 and 5");
  }

  const product = await Product.findById(productId);
  if (!product) throw new ApiError(404, "Product not found");

  const existingReview = await Review.findOne({
    user: req.user._id,
    product: productId
  });

  let review;

  if (existingReview) {
    // Update existing review
    existingReview.rating = rating;
    existingReview.comment = comment;
    review = await existingReview.save();
  } else {
    // Create new review
    review = await Review.create({
      user: req.user._id,
      product: productId,
      rating,
      comment
    });
  }

  await updateProductRating(productId);

  res.status(200).json(
    new ApiResponse(200, review, existingReview ? "Review updated" : "Review created")
  );
});

// Delete review
export const deleteReview = asyncHandler(async (req, res) => {
  const { reviewId } = req.params;

  const review = await Review.findById(reviewId);
  if (!review) throw new ApiError(404, "Review not found");

  if (!review.user.equals(req.user._id)) {
    throw new ApiError(403, "Not authorized to delete this review");
  }

  await review.deleteOne();
  await updateProductRating(review.product);

  res.status(200).json(new ApiResponse(200, {}, "Review deleted"));
});

// Get all reviews for a product
export const getReviewsForProduct = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const reviews = await Review.find({ product: productId })
    .populate("user", "fullname")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, reviews, "Product reviews"));
});
