import { Product } from "../entities/Product";

import { ProductRepository } from "../repositories/ProductRepository";

import { CategoryRepository } from "../repositories/CategoryRepository";

export class ProductService {

  constructor(
    private repository: ProductRepository,
    private categoryRepository: CategoryRepository
  ) {}

  async getAll(
    page: number,
    size: number
  ) {

    return this.repository.getAllProducts(
      page,
      size
    );
  }

  async getById(id: string) {

    const product =
      await this.repository.getProductById(id);

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    return product;
  }

  async create(data: any) {

    const category =
      await this.categoryRepository.getCategoryById(
        data.categoryId
      );

    if (!category) {
      throw new Error("Categoria inválida");
    }

    const product = Product.create(
      data.name,
      data.price,
      data.stock,
      data.categoryId
    );

    return this.repository.createProduct(product);
  }

  async update(
    id: string,
    data: any
  ) {

    const existing =
      await this.repository.getProductById(id);

    if (!existing) {
      throw new Error("Produto não encontrado");
    }

    if (
      data.categoryId &&
      data.categoryId !== existing.categoryId
    ) {

      const category =
        await this.categoryRepository.getCategoryById(
          data.categoryId
        );

      if (!category) {
        throw new Error("Nova categoria inválida");
      }
    }

    const updated = new Product(
      existing.id,
      data.name,
      data.price,
      data.stock,
      data.categoryId
    );

    return this.repository.updateProduct(
      updated
    );
  }

  async delete(id: string) {

    const product =
      await this.repository.getProductById(id);

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    return this.repository.deleteProduct(id);
  }
}