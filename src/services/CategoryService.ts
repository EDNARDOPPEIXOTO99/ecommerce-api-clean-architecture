import { Category } from "../entities/Category";
import { CategoryRepository } from "../repositories/CategoryRepository";

export class CategoryService {

  constructor(
    private repository: CategoryRepository
  ) {}

  async getAll(
    page: number,
    size: number
  ) {

    return this.repository.getAllCategories(
      page,
      size
    );
  }

  async getById(id: string) {

    const category =
      await this.repository.getCategoryById(id);

    if (!category) {
      throw new Error("Categoria não encontrada");
    }

    return category;
  }

  async create(name: string) {

    const category =
      Category.create(name);

    return this.repository.createCategory(
      category
    );
  }

  async update(
    id: string,
    name: string
  ) {

    const existing =
      await this.repository.getCategoryById(id);

    if (!existing) {
      throw new Error("Categoria não encontrada");
    }

    const category = new Category(
      existing.id,
      existing.name
    );

    category.rename(name);

    return this.repository.updateCategory(
      category
    );
  }

  async delete(id: string) {

    const category =
      await this.repository.getCategoryById(id);

    if (!category) {
      throw new Error("Categoria não encontrada");
    }

    return this.repository.deleteCategory(id);
  }
}