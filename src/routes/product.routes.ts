import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { protect } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate';
import { createProductSchema, updateProductSchema } from '../models/product.schema';

const router = Router();

// Lock down all product interactions behind our authentication layer
router.use(protect);

router.post('/', validate(createProductSchema), productController.create);
router.get('/', productController.getProductList);
router.get('/:id', productController.getProduct); // Fetch a specific product
router.put('/:id', validate(updateProductSchema), productController.update); // Edit a specific product
router.delete('/:id', productController.remove); // Delete a specific product

export default router;