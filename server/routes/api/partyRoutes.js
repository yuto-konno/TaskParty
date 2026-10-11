import express from 'express';
import {
  getPartySetting,
  updatePartySetting,
} from '../../controllers/settingController.js';
import { protect } from '../../middleware/authMiddleware.js';
import {
  checkJoinCode,
  createParty,
  joinParty,
} from '../../controllers/partyController.js';
import {
  checkJoinCode,
  createParty,
  joinParty,
} from '../../controllers/partyController.js';
import {
  createParty,
  getArchivedParties,
  deletePartyTask,
  getPartyTasks,
  updatePartyTask,
  createPartyTask,
  getTaskMembers,
  getParties,
  getDueTodayTasks,
  updateTaskComplete,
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
router.use(protect);

router.post('/join/checkCode', checkJoinCode);
router.post('/join', joinParty);

router.post('/create', createParty);

router.get('/', getParties);
router.get('/tasks', getDueTodayTasks);
router.put('/tasks', updateTaskComplete);
// API4001
router.post('/create', createParty);
// API3001
router.get('/archive', getArchivedParties);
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
// API7001
router.get('/detail/:partyId/setting', getPartySetting);
// API7002
router.put('/detail/:partyId/setting', updatePartySetting);
export default router;
