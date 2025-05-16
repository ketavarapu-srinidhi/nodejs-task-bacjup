import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  _id: { type: String, required: true, default: () => new mongoose.Types.ObjectId() },
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
}, { timestamps: true }); // Adds `createdAt` and `updatedAt` fields automatically

export const Product = mongoose.model('Product', productSchema);