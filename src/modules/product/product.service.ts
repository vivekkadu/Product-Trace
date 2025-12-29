import { prisma } from '../../config/db';

export const getProducts = async () => {
  return await prisma.product.findMany();
};

export const createProduct = async (data: any) => {
  return await prisma.product.create({ data });
};
