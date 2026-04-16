import { api } from './api';
import type { Product, CreateProductRequest } from '../types/product';

export async function getProducts(colour?: string): Promise<Product[]> {
  const params = colour ? { colour } : {};
  const { data } = await api.get<Product[]>('/api/products', { params });
  return data;
}

export async function createProduct(payload: CreateProductRequest): Promise<Product> {
  const { data } = await api.post<Product>('/api/products', payload);
  return data;
}
