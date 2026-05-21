import express from 'express';
import { validateQuery } from '../validation/middleware.js';
import { productQuerySchema } from '../validation/schemas.js';
import { ProductController } from '../controllers/productController.js';

const router = express.Router();

// GET /api/v1/products  — supports ?category=Hot Coffee&search=latte
router.get('/', validateQuery(productQuerySchema), ProductController.getProducts);

// GET /api/v1/products/categories  — unique category list
router.get('/categories', ProductController.getCategories);

// GET /api/v1/products/:id
router.get('/:id', ProductController.getProductById);

export default router;
