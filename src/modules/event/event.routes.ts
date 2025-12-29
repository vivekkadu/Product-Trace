import { Router } from 'express';
import * as eventController from './event.controller';

const router = Router();

router.post('/', eventController.createEvent);

export default router;
