import { prisma } from '../../config/db';

export const createBatch = async (data: any) => {
  return await prisma.batch.create({ data });
};
