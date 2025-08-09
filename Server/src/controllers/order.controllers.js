import asyncHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import ApiResponse from "../utils/Apiresponse.js";
import { Order } from "../models/order.models.js";
import { Product } from "../models/product.models.js";
import { Cart } from "../models/cart.models.js";

// place order
 const placeOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, "Cart is empty");
  }

  const orderItems = cart.items.map(item => ({
    product: item.product._id,
    quantity: item.quantity
  }));

  const totalAmount = cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const order=await Order.create({
    user:req.user._id,
    items:orderItems,
      shippingAddress,
    paymentMethod,
    totalAmount,
    isPaid: paymentMethod !== "COD",
    paidAt: paymentMethod !== "COD" ? Date.now() : null

  });
  //clear cart
  await cart.deleteOne();
  res.status(200).json(new ApiResponse(200,order,"order successfully"));
})
//get own order
const getOwnOrders=asyncHandler(async(req,res)=>{
    const orders=await Order.find({user:req.user._id}).populate("items.product");
    res.status(200).json(new ApiResponse(200,orders,"all orders fetched successfully")); 

})
//for admin
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate("user", "fullname email").populate("items.product");
  res.status(200).json(new ApiResponse(200, orders));
});
//update order
const updateOrderstatus=asyncHandler(async(req,res)=>{
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findById(orderId);
    if(!order) {
        throw new ApiError(404, "Order not found");
    }
    order.status = status;
    await order.save();
    res.status(200).json(new ApiResponse(200, order, "Order status updated successfully"));
})
export{
    placeOrder,
    getOwnOrders,
    getAllOrders,
    updateOrderstatus
    
}