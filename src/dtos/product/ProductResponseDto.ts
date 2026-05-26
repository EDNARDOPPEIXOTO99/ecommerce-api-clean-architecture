export class ProductResponseDto {

  constructor(
    public id: string,
    public name: string,
    public price: number,
    public stock: number,
    public categoryId: string
  ) {}

  static create(product: any) {

    return new ProductResponseDto(
      product.id,
      product.name,
      product.price,
      product.stock,
      product.categoryId
    );
  }
}