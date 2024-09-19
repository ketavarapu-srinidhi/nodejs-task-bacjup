import mongoose from 'mongoose';
import { DB_CONNECTION_STRING, DB_USER, DB_PASSWORD } from './env';

export const connect = async () => {
  try {
    await mongoose.connect(DB_CONNECTION_STRING, {
      user: DB_USER,
      pass: DB_PASSWORD,
      authSource : "admin"
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export const disconnect = async () => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected successfully');
  } catch (error) {
    console.error('MongoDB disconnection error:', error);
  }
};