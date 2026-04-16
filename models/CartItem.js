const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  pizzaId: String,
  pizzaName: String,
  pizzaImage: String,
  basePrice: Number,
  toppings: [{ name: String, price: Number }],
  quantity: { type: Number, default: 1 },
  totalPrice: Number,
}, { timestamps: true });

module.exports = mongoose.model('CartItem', CartItemSchema);