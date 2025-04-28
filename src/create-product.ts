import { connection } from './utils/databaseConnection';
import { Product } from './model/product.model';
import { products } from './data/products';

const loadProducts = async () => {
  try {
    await connection(); // Connect to MongoDB

    
   
    console.log('Existing products deleted.');

    
    const mongoProducts = products.map(({ id, ...rest }) => rest);
   
    await Product.insertMany(mongoProducts);
    console.log('Products inserted successfully.');

    process.exit(0);
  } catch (error) {
    console.error('Error inserting products:', error);
    process.exit(1);
  }
};

loadProducts();
