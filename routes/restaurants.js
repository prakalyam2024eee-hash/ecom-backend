const express = require('express');
const Restaurant = require('../models/Restaurant');
const router = express.Router();

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search menu items
router.get('/search/:query', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({
      'menu.name': { $regex: req.params.query, $options: 'i' }
    });
    
    const items = [];
    restaurants.forEach(restaurant => {
      restaurant.menu.forEach(item => {
        if (item.name.toLowerCase().includes(req.params.query.toLowerCase())) {
          items.push({
            ...item.toObject(),
            restaurantId: restaurant._id,
            restaurantName: restaurant.name
          });
        }
      });
    });
    
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update menu item price
router.patch('/:restaurantId/menu/:itemId', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    const menuItem = restaurant.menu.id(req.params.itemId);
    
    if (req.body.price) menuItem.price = req.body.price;
    if (req.body.name) menuItem.name = req.body.name;
    
    await restaurant.save();
    res.json(menuItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update restaurant info
router.patch('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(restaurant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;