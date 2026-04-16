const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');

// Get all cart items
router.get('/', async (req, res) => {
  const items = await CartItem.find();
  res.json(items);
});

// Add to cart
router.post('/', async (req, res) => {
  const { pizzaId, pizzaName, pizzaImage, basePrice, toppings, quantity } = req.body;
  const toppingTotal = toppings.reduce((sum, t) => sum + t.price, 0);
  const totalPrice = (basePrice + toppingTotal) * quantity;
  const item = new CartItem({ pizzaId, pizzaName, pizzaImage, basePrice, toppings, quantity, totalPrice });
  await item.save();
  res.json(item);
});

// Update quantity
router.put('/:id', async (req, res) => {
  const { quantity } = req.body;
  const item = await CartItem.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  const toppingTotal = item.toppings.reduce((sum, t) => sum + t.price, 0);
  item.quantity = quantity;
  item.totalPrice = (item.basePrice + toppingTotal) * quantity;
  await item.save();
  res.json(item);
});

// Remove from cart
router.delete('/:id', async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;