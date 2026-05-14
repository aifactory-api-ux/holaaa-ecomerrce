import { Router } from 'express';
import { ProductController } from './controllers.js';

export const router = Router();
export const getProducts = ProductController.getAll;
export const getProductById = ProductController.getById;
export const createProduct = ProductController.create;
export const updateProduct = ProductController.update;
export const deleteProduct = ProductController.delete;

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);