import { prisma } from '../../config/db';

export const createEvent = async (data: any) => {
  return await prisma.event.create({ data });
};
