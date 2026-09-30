import express from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import { checkJoinCode, joinParty } from '../../controllers/partyController.js';

const router = express.Router();

// router and protect middleware
router.post('/join/checkCode', protect, checkJoinCode);
router.post('/join', protect, joinParty);

export default router;
