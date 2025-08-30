import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: String,
  email: String,
  products: [
    {
      id: Number,
      brand: String,
      details: String,
      price: String,
      count: Number,
      img: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});


const Order = mongoose.model('Order', orderSchema);

export default Order;
