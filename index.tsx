// types/index.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  description: string;
  image: string;
  createdAt?: string;
}

export interface Stats {
  totalProducts: number;
  totalStock: number;
  totalValue: number;
}

export interface ProductFormData {
  name: string;
  price: number | string;
  stock: number | string;
  category: string;
  description: string;
  image: string;
}