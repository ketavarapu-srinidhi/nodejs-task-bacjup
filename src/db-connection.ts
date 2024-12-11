import mongoose from 'mongoose';
import { DB_CONNECTION_STRING } from './env';

export const connect = async () => {
  try {
    await mongoose.connect(DB_CONNECTION_STRING, {
      authSource: 'admin',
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
