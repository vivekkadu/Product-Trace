import { Router } from 'express';
import * as batchController from './batch.controller';

const router = Router();

router.post('/', batchController.createBatch);

export default router;
