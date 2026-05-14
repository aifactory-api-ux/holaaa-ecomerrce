import { Router } from 'express';
import { CartController } from './controllers.js';

export const router = Router();
export const getCart = CartController.getCart;
export const addToCart = CartController.addItem;
export const removeFromCart = CartController.removeItem;

router.get('/', getCart);
router.post('/add', addToCart);
router.post('/remove', removeFromCart);