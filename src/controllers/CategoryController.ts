import { Request, Response } from "express";

import {
  createCategorySchema,
  updateCategorySchema
} from "../schemas/category.schema";

import {
  paramsSchema
} from "../schemas/params.schema";

import {
  paginationSchema
} from "../schemas/pagination.schema";

export class CategoryController {

  constructor(
    private service: any
  ) {}

  async getAll(
    req: Request,
    res: Response
  ) {

    const { page, size } =
      paginationSchema.parse(req.query);

    const result =
      await this.service.getAll(
        page,
        size
      );

    return res.json(result);
  }

  async getById(
    req: Request,
    res: Response
  ) {

    const { id } =
      paramsSchema.parse(req.params);

    const result =
      await this.service.getById(id);

    return res.json(result);
  }

  async create(
    req: Request,
    res: Response
  ) {

    const body =
      createCategorySchema.parse(req.body);

    const result =
      await this.service.create(
        body.name
      );

    return res.status(201).json(result);
  }

  async update(
    req: Request,
    res: Response
  ) {

    const { id } =
      paramsSchema.parse(req.params);

    const body =
      updateCategorySchema.parse(req.body);

    const result =
      await this.service.update(
        id,
        body.name
      );

    return res.json(result);
  }

  async delete(
    req: Request,
    res: Response
  ) {

    const { id } =
      paramsSchema.parse(req.params);

    await this.service.delete(id);

    return res.status(204).send();
  }
}