import express from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import detailRoutes from './partyDetailRouter.js';

const router = express.Router({ mergeParams: true });
// router and protect middleware
router.use(protect);
router.use('/detail/:partyId', detailRoutes);

export default router;
