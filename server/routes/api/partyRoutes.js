import express from 'express';
import {
  getPartySetting,
  updatePartySetting,
} from '../../controllers/settingController.js';
import { protect } from '../../middleware/authMiddleware.js';
import {
  createParty,
  checkJoinCode,
  joinParty,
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

router.get('/', getParties);

router.get('/tasks', getDueTodayTasks);
router.put('/tasks', updateTaskComplete);

router.post('/join/checkCode', checkJoinCode);
router.post('/join', joinParty);

router.get('/archive', getArchivedParties);

router.post('/create', createParty);

router.get('/detail/:partyId', getPartyTasks);
router.put('/detail/:partyId', updatePartyTask);
router.delete('/detail/:partyId', deletePartyTask);

router.post('/detail/:partyId/task/create', createPartyTask);
router.get('/detail/:partyId/task/member', getTaskMembers); // co the la hien thi member cho modal task

router.get('/detail/:partyId/member', getMembers);
router.put('/detail/:partyId/member', updateMembers);
router.post('/detail/:partyId/member/checkCode', checkCode);
router.post('/detail/:partyId/member/saveCode', saveCode);
router.post('/detail/:partyId/member/leaveParty', leaveParty);
router.put('/detail/:partyId/member/archive', archiveParty);

router.get('/detail/:partyId/setting', getPartySetting);
router.put('/detail/:partyId/setting', updatePartySetting);
export default router;
