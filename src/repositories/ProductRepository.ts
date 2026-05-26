import { pool } from "../database/connection";
import { Product } from "../entities/Product";

export class ProductRepository {

  async createProduct(product: Product) {

    const result = await pool.query(
      `
      INSERT INTO products
      (
        id,
        name,
        price,
        stock,
        category_id
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [
        product.id,
        product.name,
        product.price,
        product.stock,
        product.categoryId
      ]
    );

    return result.rows[0] || null;
  }

  async getAllProducts(
    page: number,
    size: number
  ) {

    const offset = (page - 1) * size;

    const result = await pool.query(
      `
      SELECT
        id,
        name,
        price,
        stock,
        category_id as "categoryId"
      FROM products
      LIMIT $1 OFFSET $2
      `,
      [size, offset]
    );

    return result.rows;
  }

  async getProductById(id: string) {

    const result = await pool.query(
      `
      SELECT
        id,
        name,
        price,
        stock,
        category_id as "categoryId"
      FROM products
      WHERE id = $1
      `,
      [id]
    );

    return result.rows[0] || null;
  }

  async updateProduct(product: Product) {

    const result = await pool.query(
      `
      UPDATE products
      SET
        name = $1,
        price = $2,
        stock = $3,
        category_id = $4
      WHERE id = $5
      RETURNING *
      `,
      [
        product.name,
        product.price,
        product.stock,
        product.categoryId,
        product.id
      ]
    );

    return result.rows[0] || null;
  }

  async deleteProduct(id: string) {

    const result = await pool.query(
      `
      DELETE FROM products
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    return result.rows[0] || null;
  }
}