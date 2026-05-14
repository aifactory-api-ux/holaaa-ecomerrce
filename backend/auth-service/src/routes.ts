import { Router } from 'express';
import { AuthController } from './controllers.js';

export const router = Router();
export const login = AuthController.login;
export const register = AuthController.register;
export const me = AuthController.getMe;

router.post('/login', login);
router.post('/register', register);
router.get('/me', me);