export class Product {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public nuts: boolean,
    public image: string,
    public vegeterian: boolean,
    public spiciness: number,
    public categoryId: number,
  ) {}
}

export class Category {
  constructor(
    public id: number,
    public name: string,
  ) {}
}

export class CartItem {
  quantity?: number;
  price?: number;
  product?: Product;
}
