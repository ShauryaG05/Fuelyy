import { Router } from 'express';
import { adduserRecord, getMe } from '../controllers/user.controller.js';

const router = Router();

router.post('/addRecord', adduserRecord);
router.get('/getme', getMe);

export default router;
