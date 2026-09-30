import express from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import {
  deletePartyTask,
  getPartyTasks,
  updatePartyTask,
  createPartyTask,
  getTaskMembers,
} from '../../controllers/partyController.js';
const router = express.Router({ mergeParams: true });
// router and protect middleware
router.use(protect);
router.get('/detail/:partyId', getPartyTasks);
router.put('/detail/:partyId', updatePartyTask);
router.delete('/detail/:partyId', deletePartyTask);
router.post('/detail/:partyId/createTask', createPartyTask);
router.get('/detail/:partyId/member', getTaskMembers);

export default router;
