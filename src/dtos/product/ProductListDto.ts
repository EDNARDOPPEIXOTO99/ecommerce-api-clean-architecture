export class ProductListDto {

  constructor(
    public data: any[],
    public page: number,
    public size: number
  ) {}

  static create(
    data: any[],
    page: number,
    size: number
  ) {

    return new ProductListDto(
      data,
      page,
      size
    );
  }
}