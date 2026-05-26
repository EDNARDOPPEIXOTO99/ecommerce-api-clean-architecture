import { Request, Response } from "express";

import {
  createProductSchema,
  updateProductSchema
} from "../schemas/product.schema";

import {
  paramsSchema
} from "../schemas/params.schema";

import {
  paginationSchema
} from "../schemas/pagination.schema";

export class ProductController {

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
      createProductSchema.parse(req.body);

    const result =
      await this.service.create(body);

    return res.status(201).json(result);
  }

  async update(
    req: Request,
    res: Response
  ) {

    const { id } =
      paramsSchema.parse(req.params);

    const body =
      updateProductSchema.parse(req.body);

    const result =
      await this.service.update(
        id,
        body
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