export interface Product {
  id: string,
  name: string,
  description: string,
  price: string,
  oldPrice: string,
  imageUrl: string,
}

export interface Category {
  id: number,
  name: string,
  slug: string,
  parentId: number,
}
