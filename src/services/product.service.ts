// src/services/product.service.ts

import { ProductEntity } from '../entities/product.entity';
import { products } from '../data/products';
import { v4 as uuidv4 } from 'uuid';

// Local mutable copy of products array
let PRODUCTS: ProductEntity[] = [...products];

export class ProductService {
  // Get all products
  getAllProducts(): ProductEntity[] {
    return PRODUCTS;
  }

  // Get product by id
  getProductBy(id: string): ProductEntity | undefined {
    return PRODUCTS.find(p => p.id === id);
  }

  // Create a new product
  createProduct(productData: Omit<ProductEntity, 'id'>): ProductEntity {
    const newProduct: ProductEntity = {
      id: uuidv4(),
      ...productData,
    };
    PRODUCTS.push(newProduct);
    return newProduct;
  }

  // Update existing product by id
  updateProduct(id: string, productData: Partial<Omit<ProductEntity, 'id'>>): ProductEntity | undefined {
    const index = PRODUCTS.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    PRODUCTS[index] = { ...PRODUCTS[index], ...productData };
    return PRODUCTS[index];
  }

  // Delete product by id
  deleteProduct(id: string): boolean {
    const index = PRODUCTS.findIndex(p => p.id === id);
    if (index === -1) return false;
    PRODUCTS.splice(index, 1);
    return true;
  }
}
