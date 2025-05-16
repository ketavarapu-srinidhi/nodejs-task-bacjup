import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';
 
export class ProductController {
  // Get all products
  public static getProducts = async (req: Request, res: Response) => {
     
    try{
    const products =  await ProductService.getAllProducts();
    
    res.status(200).json({ data: products });
    }
    catch(err){
      
      return res.status(404).json( { error: "error in fetching data" } );
    }
   
  };

  // Get a single product by ID
  public static getProductById =  async (req: Request, res: Response) => {
    const productId = req.params.productId;
    try{
    const product =  await ProductService.getProductBy(productId);
    console.log(product);
    res.status(200).json({ data: product });
    }
    catch(error) {
      return res.status(404).json( { error: 'Product not found' } );
    }
   
  };

  public static postProduct = async (req: Request, res: Response) => {
    try{
    const product = await ProductService.createProduct(req.body);
    console.log("controller",product);
    return res.status(201).json({ data: product });
    }
    catch(error){
        return res.status(404).json({ data: null, error: { message: 'No product with such id' } });
    }
    
    
  };

  
  public static updateProduct = async (req: Request, res: Response) => {
    const productId = req.params?.productId;
    if(!productId){
        return res.status(404).json({ error: 'Product not found' });
    }
    const prod = await ProductService.updateProduct(productId,req.body);
     console.log("this is controller",prod);
    if(!prod){
        return res.status(404).json({ error: 'Product not found' });
    }
    else 
    return res.status(200).json({ data: prod });
  };

  public static deleteProduct = async (req: Request, res: Response) => {  
    const productId = req.params?.productId;
    if(!productId){
        return res.status(404).json({ error: 'Product not found' });
    }
    const isProdDeleted = await ProductService.deleteProduct(productId);
    if (!isProdDeleted) {
      return res.status(404).json({ error: 'Product not found' });
    } 
    else 
    return res.status(200).json({message:"Product deleted successfully"});
  };





}
