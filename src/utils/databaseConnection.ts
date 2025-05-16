import {DB_USER,DB_PASSWORD,DB_NAME,DB_HOST,DB_PORT,DB_CONNECTION_STRING} from '../env/mongodb-connection';
import mongoose from 'mongoose';

export const connection = async () => {
    try {
      await mongoose.connect(DB_CONNECTION_STRING);
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('Failed to connect to MongoDB:', err);
      process.exit(1); 
    }
  };

  export const disconnect = async ()=>{
    try{
      await mongoose.connection.close();
    }
    catch(err){
      process.exit(1);
    }
  }