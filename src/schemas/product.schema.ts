import { z } from "zod";

export const createProductSchema =
  z.object({
    name: z.string().min(3),
    price: z.number().positive(),
    stock: z.number().min(0),
    categoryId: z.string().uuid()
  });

export const updateProductSchema =
  z.object({
    name: z.string().min(3).optional(),
    price: z.number().positive().optional(),
    stock: z.number().min(0).optional(),
    categoryId: z.string().uuid().optional()
  });