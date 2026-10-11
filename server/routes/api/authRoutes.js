import express from 'express';
import {
  getTokenDemo,
  loginUser,
  registerUser,
  statusApi,
} from '../../controllers/authController.js';
import { protect } from '../../middleware/authMiddleware.js';

const router = express.Router();
//router
router.post('/status', statusApi);
router.post('/statusprotect', protect, statusApi);
router.post('/tokendemo', getTokenDemo);

router.post('/signUp', registerUser);
router.post('/signIn', loginUser);

export default router;
