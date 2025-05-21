// src/routes/productRoutes.ts

import { Router } from 'express';
import { ProductController } from '../controller/productController';

const router = Router();

router.get('/products', ProductController.getProducts);
router.get('/products/:productId', ProductController.getProductById);
router.post('/products', ProductController.createProduct);
router.put('/products/:productId', ProductController.updateProduct);
router.delete('/products/:productId', ProductController.deleteProduct);

export default router;
