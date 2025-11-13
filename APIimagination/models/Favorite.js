const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    pizzaId: { type: String, required: true, unique: true }, // Changed from Number to String
    name: { type: String, required: true },
    pizzeria: { type: String, required: true },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Favorite', favoriteSchema);