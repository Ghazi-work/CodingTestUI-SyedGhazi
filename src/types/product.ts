export interface Product {
  id: string;
  name: string;
  colour: string;
  price: number;
  createdAt: string;
}

export interface CreateProductRequest {
  name: string;
  colour: string;
  price: number;
}
