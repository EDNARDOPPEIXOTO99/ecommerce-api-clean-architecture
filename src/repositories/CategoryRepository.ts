import { pool } from "../database/connection";
import { Category } from "../entities/Category";

export class CategoryRepository {

  async createCategory(category: Category) {

    const result = await pool.query(
      `
      INSERT INTO categories (id, name)
      VALUES ($1, $2)
      RETURNING *
      `,
      [category.id, category.name]
    );

    return result.rows[0] || null;
  }

  async getAllCategories(
    page: number,
    size: number
  ) {

    const offset = (page - 1) * size;

    const result = await pool.query(
      `
      SELECT * FROM categories
      LIMIT $1 OFFSET $2
      `,
      [size, offset]
    );

    return result.rows;
  }

  async getCategoryById(id: string) {

    const result = await pool.query(
      `
      SELECT * FROM categories
      WHERE id = $1
      `,
      [id]
    );

    return result.rows[0] || null;
  }

  async updateCategory(category: Category) {

    const result = await pool.query(
      `
      UPDATE categories
      SET name = $1
      WHERE id = $2
      RETURNING *
      `,
      [category.name, category.id]
    );

    return result.rows[0] || null;
  }

  async deleteCategory(id: string) {

    const result = await pool.query(
      `
      DELETE FROM categories
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    return result.rows[0] || null;
  }
}