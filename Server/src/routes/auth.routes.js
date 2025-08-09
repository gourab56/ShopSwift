import express from 'express';
import {
  
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken
} from '../controllers/auth.controllers.js';
import { verifyJwt } from '../middlewares/auth.middleware.js';

const router = express.Router();


router.post('/register', registerUser);


router.post('/login', loginUser);


router.post('/logout', verifyJwt, logoutUser)
router.post('/refresh-token', refreshAccessToken);

export default router;
