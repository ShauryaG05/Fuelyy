import { Router } from 'express';
import { adduserRecord } from '../controllers/user.controller.js'

const router = Router();

router.post('/addRecord', adduserRecord);

export default router;
