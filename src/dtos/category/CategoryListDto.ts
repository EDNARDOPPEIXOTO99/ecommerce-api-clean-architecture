export class CategoryListDto {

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

    return new CategoryListDto(
      data,
      page,
      size
    );
  }
}