import { Request, Response, NextFunction } from 'express';
import * as batchService from './batch.service';

export const createBatch = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const batch = await batchService.createBatch(req.body);
    res.status(201).json({ success: true, data: batch });
  } catch (error) {
    next(error);
  }
};
