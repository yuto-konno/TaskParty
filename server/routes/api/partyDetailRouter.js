import express from 'express';
import { partyDetailControler } from '../../controllers/partyController.js';
const router = express.Router({ mergeParams: true });

router.get('/', partyDetailControler.get);
export default router;
