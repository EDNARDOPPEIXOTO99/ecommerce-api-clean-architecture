import { Router } from "express";

import { CategoryRepository } from "../repositories/CategoryRepository";

import { CategoryService } from "../services/CategoryService";

import { CategoryController } from "../controllers/CategoryController";

import { authMiddleware } from "../middlewares/authMiddleware";

import { authorize } from "../middlewares/authorize";

const router = Router();

const repository = new CategoryRepository();

const service = new CategoryService(
  repository
);

const controller = new CategoryController(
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