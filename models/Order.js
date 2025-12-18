const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number,
  restaurantName: String
});

const orderSchema = new mongoose.Schema({
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  items: [orderItemSchema],
  total: Number,
  status: { type: String, default: 'pending' },
  deliveryAddress: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);