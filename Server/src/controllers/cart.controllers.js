import asynHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import { Product } from "../models/product.models.js";
import Apiresponse from "../utils/Apiresponse.js";
import { Cart } from "../models/cart.models.js";
//add to cart
 const addToCart = asynHandler(async (req, res) => {
    const { productId, quantity } = req.body;
    const product=await Product.findById(productId);
    if (!product) {
        throw new ApiError(404, "Product not found");
    }
    const cart = await Cart.findOne({ user: req.user._id });
    if(!cart) {
        cart =await Cart.create({
            user: req.user._id,
            items: [{ product: productId, quantity}]
        });
        
    }
    else{
        const itemIndex=cart.items.findIndex(item => item.product.equals(productId));
        if(itemIndex>-1) {
            cart.items[itemIndex].quantity += quantity;
        }
        else{
            cart.items.push({ product: productId, quantity });
        }
    }
    await cart.save();
    res.status(200).json(new Apiresponse(200,cart,"Product added to cart successfully"));
})
//get cart items
 const getCartItems =asynHandler(async (req, res) => {
    const {productId,quantity} = req.body;
    const cart=await Cart.findOne({user:req.user._id}).populate("items.product");
    if(!cart) {
        throw new ApiError(404, "Cart not found");
    }
    res.status(200).json(new Apiresponse(200,cart,"Cart items fetched successfully"));   
})
//update item successfully
 const updateCartItem=asynHandler(async(req,res)=>{
    const{ productId, quantity } = req.body;
    const cart= await Cart.findOne({ user: req.user._id });
    if(!cart) {
        throw new ApiError(404, "Cart not found");
    }
   const item=cart.items.find(item=>item.product.equals(productId));
   if(!item) {
    throw new ApiError(404, "Item not found in cart");
   }
   item.quantity = quantity;
   await cart.save();
   res.status(200).json(new Apiresponse(200, cart, "Cart item updated successfully"));
})
//remove item from cart
const removeItem=asynHandler(async(req,res)=>{
    const {productId}=req.body;
    const cart=await Cart.findById(productId);
    if(!cart){
        throw new ApiError(404,"cartnot found")
    }
     cart.items = cart.items.filter(item => !item.product.equals(productId));
     await cart.save();;
     res.status(200).json(new Apiresponse(200, cart, "Item removed from cart successfully"));
})
//clear cart
 const clearCart=asynHandler(async(req,res)=>{
const cart=await Cart.findOneAndDelete({user:req.user._id});

    res.status(200).json(new Apiresponse(200, {},"cart cleared"));
})
export {
    addToCart,
    getCartItems,
    updateCartItem,
    removeItem,
    clearCart
}

    

    
