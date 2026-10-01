import express from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import { checkJoinCode, joinParty } from '../../controllers/partyController.js';
import {
  deletePartyTask,
  getPartyTasks,
  updatePartyTask,
  createPartyTask,
  getTaskMembers,
} from '../../controllers/partyController.js';
import {
  getMembers,
  updateMembers,
  checkCode,
  saveCode,
  leaveParty,
  archiveParty,
} from '../../controllers/memberController.js';
const router = express.Router({ mergeParams: true });
// router and protect middleware
router.post('/join/checkCode', protect, checkJoinCode);
router.post('/join', protect, joinParty);
router.use(protect);
router.get('/detail/:partyId', getPartyTasks);
router.put('/detail/:partyId', updatePartyTask);
router.delete('/detail/:partyId', deletePartyTask);
router.post('/detail/:partyId/createTask', createPartyTask);
router.get('/detail/:partyId/task/members', getTaskMembers);
router.get('/detail/:partyId/members', getMembers);
router.put('/detail/:partyId/member', updateMembers);
router.post('/detail/:partyId/member/checkCode', checkCode);
router.post('/detail/:partyId/member/saveCode', saveCode);
router.post('/detail/:partyId/member/leaveParty', leaveParty);
router.put('/detail/:partyId/member/archive', archiveParty);

export default router;
