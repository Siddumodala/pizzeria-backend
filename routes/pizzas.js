const express = require('express');
const router = express.Router();

// Static pizza data — no DB needed for the menu
const pizzas = [
  { id: '1', name: 'Margherita', basePrice: 199, image: 'MARGHERITA.jpg', description: 'Classic tomato & mozzarella' },
  { id: '2', name: 'Pepperoni', basePrice: 249, image: 'pepperoni.jpg', description: 'Loaded with pepperoni slices' },
  { id: '3', name: 'BBQ Chicken', basePrice: 279, image: 'BBQ-chicken-pizza.jpg', description: 'Smoky BBQ sauce & grilled chicken' },
  { id: '4', name: 'Veggie Supreme', basePrice: 229, image: 'veggie supreme.jpg', description: 'Garden fresh vegetables' },
  { id: '5', name: 'Paneer Tikka', basePrice: 259, image: 'pannertikka.jpeg', description: 'Spiced Indian paneer' },
  { id: '6', name: 'Four Cheese', basePrice: 299, image: 'four cheese.jpg', description: 'Mozzarella, cheddar, gouda, parmesan' },
  { id: '7', name: 'Mexican Wave', basePrice: 269, image: 'Mexican_Green_Wave.jpg', description: 'Jalapeños, beans & salsa' },
  { id: '8', name: 'Mushroom Melt', basePrice: 239, image: 'mushroom.jpg', description: 'Wild mushrooms & truffle oil' },
  { id: '9', name: 'Chicken Ranch', basePrice: 269, image: 'chicken ranch.jpg', description: 'Ranch sauce with grilled chicken' },
];

router.get('/', (req, res) => res.json(pizzas));

module.exports = router;