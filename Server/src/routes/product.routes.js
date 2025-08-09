import express from 'express';
import {  deleteProduct,
   getAllProduct,
   getSingleProduct,
   updateProduct,
   createProduct } from '../controllers/product.controllers.js';
import {verifyJwt} from '../middlewares/auth.middleware.js';
import {upload} from '../middlewares/multer.middlewares.js';
const router= express.Router();
router.post('/', verifyJwt, upload.array('images', 5), createProduct);
router.get('/', getAllProduct);
router.get('/:productId', getSingleProduct);
router.put('/:productId', verifyJwt, updateProduct);
router.delete('/:productId', verifyJwt, deleteProduct);
export default router;