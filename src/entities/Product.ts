import { randomUUID } from "crypto";

export class Product {
  private constructor(
    public readonly id: string,
    public name: string,
    public price: number,
    public stock: number,
    public categoryId: string,
    public readonly createdAt: Date
  ) {}

  static create(
    name: string,
    price: number,
    stock: number,
    categoryId: string
  ): Product {
    return new Product(
      randomUUID(),
      name,
      price,
      stock,
      categoryId,
      new Date()
    );
  }

  static restore(
    id: string,
    name: string,
    price: number,
    stock: number,
    categoryId: string,
    createdAt: Date
  ): Product {
    return new Product(id, name, price, stock, categoryId, createdAt);
  }

  updateFields(
    name?: string,
    price?: number,
    stock?: number,
    categoryId?: string
  ): void {
    if (name) this.name = name;
    if (price) this.price = price;
    if (stock) this.stock = stock;
    if (categoryId) this.categoryId = categoryId;
  }
}