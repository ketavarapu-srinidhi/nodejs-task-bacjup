import { title } from 'process';
import { products as product } from '../data/products';
import { ProductEntity } from '../entities/product.entity';
import { v4 as uuidv4 } from 'uuid';
import { Product } from '../model/product.model';
import { formatProduct } from '../utils/helper';

const products: ProductEntity[] = product;
export class ProductService {
  public static async getAllProducts(): Promise<ProductEntity[]> {
    try {
      const products1 = await Product.find(); // Fetch all products
      console.log(products1);
      return products1.map(product => ({
        id: product._id.toString(), // Convert `_id` ObjectId to `id` string
        title: product.title,
        description: product.description,
        price: product.price,
      }));
    } catch (error) {
      console.log(error);
      throw new Error(`Error fetching products`);
    }
  }
  
  public static async getProductBy(productId: string): Promise<ProductEntity | undefined> {
     try{
      const product = await Product.findById(productId);
      if(!product)
        throw new Error(`Product not found`);
      return ({
        id: product._id.toString(), // Convert `_id` ObjectId to `id` string
        title: product.title,
        description: product.description,
        price: product.price,
      });
     } 
     catch(error){
      console.log(error);
      throw new Error(`Error fetching products`);
     }
  }

  public static async createProduct(body: ProductEntity){

    try {
      const product = new Product(body);
      console.log(product);
      const prod= await product.save(); // Save to MongoDB
      console.log("this is mongoose product", prod);
      let savedProduct= {};
       formatProduct(prod,savedProduct);   
    return savedProduct;
      console.log("this is saved product",savedProduct);
      return savedProduct;
    } catch (error) {
      throw new Error(`Error creating product: ${error}`);
    }

  }

  public static async updateProduct(id:string, body: ProductEntity):Promise<any>{
   
    const updatedProduct= await Product.findByIdAndUpdate(id, body, {
      new: true,          // return the updated document
      runValidators: true // validate based on schema
    });
    console.log(updatedProduct);
    if(!updatedProduct) return undefined;
    let savedProduct= {}
    formatProduct(updatedProduct,savedProduct); 
    console.log("this is",savedProduct);
    console.log("this is updated product",updatedProduct);  
    return savedProduct;
  }

  public static async deleteProduct(productId:string){

    try {
      const result = await Product.findByIdAndDelete(productId);
      return result;
    } catch (error) {
      console.error('Error deleting product:', error);
    }
    }
  
    
}
