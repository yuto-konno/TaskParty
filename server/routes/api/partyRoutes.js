import express from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import detailRoutes from './partyDetailRouter.js';

const router = express.Router();
// router and protect middleware
router.use('detail/:partyId', protect, detailRoutes);

export default router;
