import express from 'express';
import { getTokenDemo, statusApi } from '../../controllers/authController.js';
import { protect } from '../../middleware/authMiddleware.js';

const router = express.Router();
//router
router.post('/status', statusApi);
router.post('/statusprotect', protect, statusApi);
router.post('/tokendemo', getTokenDemo);

export default router;
