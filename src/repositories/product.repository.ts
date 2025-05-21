import { products } from '../data/products';
import { ProductEntity } from '../entities/product.entity';

export class ProductRepository {
  getProductById(productId: string) {
    throw new Error('Method not implemented.');
  }
  private products: ProductEntity[] = [];

  constructor() {
    this.products = [...products]; 
  }

  getAllProducts(): ProductEntity[] {
    return this.products;
  }

  findById(productId: string): ProductEntity | undefined {
    return this.products.find((product) => product.id === productId);
  }

  createProduct(product: ProductEntity): ProductEntity {
    const exists = this.products.find((p) => p.id === product.id);
    if (exists) {
      throw new Error('Product with this ID already exists.');
    }

    this.products.push(product);
    return product;
  }

  updateProduct(productId: string, updatedData: Partial<Omit<ProductEntity, 'id'>>): ProductEntity {
    const index = this.products.findIndex((product) => product.id === productId);

    if (index === -1) {
      throw new Error('Product not found.');
    }

    const updatedProduct: ProductEntity = {
      ...this.products[index],
      ...updatedData,
      id: productId,
    };

    this.products[index] = updatedProduct;
    return updatedProduct;
  }

  deleteProduct(productId: string): void {
    const index = this.products.findIndex((product) => product.id === productId);

    if (index === -1) {
      throw new Error('Product not found.');
    }

    this.products.splice(index, 1);
  }
}
