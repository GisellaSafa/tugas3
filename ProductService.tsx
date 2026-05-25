// lib/productService.ts
import { Product } from "@/types";

const STORAGE_KEY = "products_db";

const getInitialProducts = (): Product[] => {
  if (typeof window === "undefined") return [];
  
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data) as Product[];
  }
  
  // Seed initial data
  const initialProducts: Product[] = [
    {
      id: "1",
      name: "Kaos Polos Premium",
      price: 99000,
      stock: 45,
      category: "Fashion",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
      description: "Kaos katun 100% premium, nyaman dipakai sehari-hari",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Sepatu Sneakers",
      price: 399000,
      stock: 12,
      category: "Footwear",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300",
      description: "Sepatu casual modern dengan sol empuk",
      createdAt: new Date().toISOString(),
    },
  ];
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
  return initialProducts;
};

export const getProducts = (): Product[] => {
  if (typeof window === "undefined") return [];
  return getInitialProducts();
};

const saveProducts = (products: Product[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

export const getProductById = (id: string): Product | undefined => {
  const products = getProducts();
  return products.find((p) => p.id === id);
};

export const createProduct = (productData: Omit<Product, "id" | "createdAt">): Product => {
  const products = getProducts();
  const newProduct: Product = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...productData,
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
};

export const updateProduct = (id: string, updatedData: Partial<Product>): Product | null => {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedData };
    saveProducts(products);
    return products[index];
  }
  return null;
};

export const deleteProduct = (id: string): boolean => {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  saveProducts(filtered);
  return true;
};