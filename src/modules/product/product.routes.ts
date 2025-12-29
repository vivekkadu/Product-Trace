import { Router } from 'express';
import * as productController from './product.controller';

const router = Router();

router.get('/', productController.getProducts);
router.post('/', productController.createProduct);

export default router;
