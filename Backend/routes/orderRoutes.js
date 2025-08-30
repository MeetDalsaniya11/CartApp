import express from 'express';
import Order from '../models/Order.js';


const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { userId, products } = req.body;

    const order = new Order({ userId, products });
    await order.save();

    res.status(201).json({ message: 'Order saved successfully', order });
  } catch (error) {
    console.error('Order save failed:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
