import express from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import {
  getPartyTasks,
  updatePartyTask,
} from '../../controllers/partyController.js';
const router = express.Router({ mergeParams: true });
// router and protect middleware
router.use(protect);
router.get('/detail/:partyId', getPartyTasks);
router.put('/detail/:partyId', updatePartyTask);

export default router;
