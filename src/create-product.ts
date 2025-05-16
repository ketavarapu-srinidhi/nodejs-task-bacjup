import { connection,disconnect } from './utils/databaseConnection';
import { Product } from './model/product.model';
import { products } from './data/products';


const loadProducts = async () => {
  try {
    await connection(); // Connect to MongoDB

    console.log('Existing products deleted.');
    
    await Product.deleteMany({});
 

    const mongoProducts = products.map((item)=>{
      return {...item,_id:item.id}
    });
    
    await Product.insertMany(mongoProducts);
    console.log('Products inserted successfully.');

    
    await disconnect();
    // process.exit(0);
  } catch (error) {
    console.error('Error inserting products:', error);
    process.exit(1);
  }
};

loadProducts();
