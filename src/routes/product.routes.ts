import { Router } from "express";

import { ProductRepository } from "../repositories/ProductRepository";

import { CategoryRepository } from "../repositories/CategoryRepository";

import { ProductService } from "../services/ProductService";

import { ProductController } from "../controllers/ProductController";

import { authMiddleware } from "../middlewares/authMiddleware";

import { authorize } from "../middlewares/authorize";

const router = Router();

const productRepository =
  new ProductRepository();

const categoryRepository =
  new CategoryRepository();

const service = new ProductService(
  productRepository,
  categoryRepository
);

const controller = new ProductController(
  service
);

router.get(
  "/",
  controller.getAll.bind(controller)
);

router.get(
  "/:id",
  controller.getById.bind(controller)
);

router.post(
  "/",
  authMiddleware,
  authorize("admin"),
  controller.create.bind(controller)
);

router.put(
  "/:id",
  authMiddleware,
  authorize("admin"),
  controller.update.bind(controller)
);

router.delete(
  "/:id",
  authMiddleware,
  authorize("admin"),
  controller.delete.bind(controller)
);

export default router;