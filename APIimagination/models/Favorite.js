const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    pizzaId: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    pizzeria: { type: String, required: true },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Favorite', favoriteSchema);
