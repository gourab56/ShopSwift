import express from 'express';
import {
    addToCart,
    getCartItems,
    updateCartItem,
    removeItem,
    clearCart
} from '../controllers/cart.controllers.js';
import {verifyJwt} from '../middlewares/auth.middleware.js';
const router=express.Router();
router.use(verifyJwt); // All routes need auth


router.post("/", addToCart);


router.get("/", getCartItems);

router.put("/", updateCartItem);


router.delete("/:productId", removeItem);


router.delete("/", clearCart);

export default router;

