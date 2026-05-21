import express from 'express';
import { auth } from '../middleware/auth.js';
import { validate } from '../validation/middleware.js';
import { createOrderSchema } from '../validation/schemas.js';
import { PaymentController } from '../controllers/paymentController.js';
import { orderLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

router.post(
  '/create-intent',
  auth,
  orderLimiter,
  validate(createOrderSchema),
  PaymentController.createPaymentIntent
);

router.post('/confirm', auth, PaymentController.confirmPayment);

router.get('/status/:orderId', auth, PaymentController.getPaymentStatus);

router.post('/webhook', express.raw({ type: 'application/json' }), PaymentController.webhook);

export default router;
