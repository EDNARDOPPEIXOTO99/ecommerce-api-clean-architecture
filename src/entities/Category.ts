import { randomUUID } from "crypto";

export class Category {
  private constructor(
    public readonly id: string,
    public name: string,
    public readonly createdAt: Date
  ) {}

  static create(name: string): Category {
    return new Category(randomUUID(), name, new Date());
  }

  static restore(id: string, name: string, createdAt: Date): Category {
    return new Category(id, name, createdAt);
  }

  rename(newName: string): void {
    this.name = newName;
  }
}