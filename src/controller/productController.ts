// src/controller/productController.ts

import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';

const productService = new ProductService();

export class ProductController {
  static getProducts(req: Request, res: Response) {
    const products = productService.getAllProducts();
    res.json({ data: products });
  }

  static getProductById(req: Request, res: Response) {
    const productId = req.params.productId;
    const product = productService.getProductBy(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ data: product });
  }

  static createProduct(req: Request, res: Response) {
    const productData = req.body;
    if (!productData.title || !productData.description || typeof productData.price !== 'number') {
      return res.status(400).json({ error: 'Invalid product data' });
    }
    const newProduct = productService.createProduct(productData);
    res.status(201).json({ data: newProduct });
  }

  static updateProduct(req: Request, res: Response) {
    const productId = req.params.productId;
    const productData = req.body;
    const updatedProduct = productService.updateProduct(productId, productData);
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ data: updatedProduct });
  }

  static deleteProduct(req: Request, res: Response) {
    const productId = req.params.productId;
    const deleted = productService.deleteProduct(productId);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  }
}
