import express from 'express';
import { auth } from '../middleware/auth.js';
import { validate } from '../validation/middleware.js';
import { registerSchema, loginSchema } from '../validation/schemas.js';
import { AuthController } from '../controllers/authController.js';
import { authLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/register', authLimiter, validate(registerSchema), AuthController.register);

router.post('/login', authLimiter, validate(loginSchema), AuthController.login);

router.get('/me', auth, AuthController.getProfile);

export default router;
