import express from "express";
import {
  placeOrder,
      getOwnOrders,
      getAllOrders,
      updateOrderstatus
} from "../controllers/order.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(verifyJwt); 


router.post("/", placeOrder);


router.get("/my", getOwnOrders);


router.get("/", getAllOrders);
router.put("/:orderId",updateOrderstatus);

export default router;
