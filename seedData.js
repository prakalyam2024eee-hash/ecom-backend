const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');

const restaurants = [
  {
    name: "Pizza Palace",
    cuisine: "Italian, Pizza",
    rating: 4.2,
    deliveryTime: "30-40 mins",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=200&fit=crop",
    menu: [
      { name: "Margherita Pizza", description: "Fresh tomatoes, mozzarella, basil", price: 299, category: "Pizza", veg: true },
      { name: "Pepperoni Pizza", description: "Pepperoni, mozzarella, tomato sauce", price: 399, category: "Pizza", veg: false },
      { name: "Garlic Bread", description: "Crispy bread with garlic butter", price: 149, category: "Sides", veg: true }
    ]
  },
  {
    name: "Burger Junction",
    cuisine: "American, Burgers",
    rating: 4.0,
    deliveryTime: "25-35 mins",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=200&fit=crop",
    menu: [
      { name: "Classic Burger", description: "Beef patty, lettuce, tomato, onion", price: 249, category: "Burgers", veg: false },
      { name: "Chicken Burger", description: "Grilled chicken, mayo, lettuce", price: 229, category: "Burgers", veg: false },
      { name: "French Fries", description: "Crispy golden fries", price: 99, category: "Sides", veg: true }
    ]
  },
  {
    name: "Spice Garden",
    cuisine: "Indian, North Indian",
    rating: 4.5,
    deliveryTime: "35-45 mins",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=200&fit=crop",
    menu: [
      { name: "Butter Chicken", description: "Creamy tomato curry with chicken", price: 349, category: "Main Course", veg: false },
      { name: "Paneer Tikka", description: "Grilled cottage cheese with spices", price: 279, category: "Starters", veg: true },
      { name: "Biryani", description: "Fragrant rice with chicken", price: 399, category: "Rice", veg: false }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/foodieexpress');
    await Restaurant.deleteMany({});
    await Restaurant.insertMany(restaurants);
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();