import express from 'express';
import { auth } from '../middleware/auth.js';
import { RewardController } from '../controllers/rewardController.js';

const router = express.Router();

// GET /api/v1/rewards  — user stars balance
router.get('/', auth, RewardController.getRewards);

export default router;
