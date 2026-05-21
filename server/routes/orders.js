import express from 'express';
import { auth } from '../middleware/auth.js';
import { validate } from '../validation/middleware.js';
import { createOrderSchema } from '../validation/schemas.js';
import { OrderController } from '../controllers/orderController.js';
import { orderLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/', auth, orderLimiter, validate(createOrderSchema), OrderController.createOrder);

router.get('/', auth, OrderController.getUserOrders);

router.get('/:id', auth, OrderController.getOrderById);

router.patch('/:id/cancel', auth, OrderController.cancelOrder);

export default router;
