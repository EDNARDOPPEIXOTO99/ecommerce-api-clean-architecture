export class CategoryResponseDto {

  constructor(
    public id: string,
    public name: string
  ) {}

  static create(category: any) {

    return new CategoryResponseDto(
      category.id,
      category.name
    );
  }
}