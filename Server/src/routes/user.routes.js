import express  from 'express'
import { getCurrentUser,updateUserProfile } from '../controllers/user.controllers.js'
import { verifyJwt } from '../middlewares/auth.middleware.js';
const router=express.Router();
router.get('/me', verifyJwt, getCurrentUser)
router.put('/update', verifyJwt, updateUserProfile)
export default router;