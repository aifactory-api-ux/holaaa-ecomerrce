import { Router } from 'express';
import { OrderController } from './controllers.js';

export const router = Router();
export const getOrders = OrderController.getOrders;
export const getOrderById = OrderController.getOrderById;
export const checkout = OrderController.checkout;

router.get('/', getOrders);
router.get('/:id', getOrderById);
router.post('/checkout', checkout);