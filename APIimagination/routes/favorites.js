const express = require('express');
const Favorite = require('../models/Favorite');

const router = express.Router();

// GET all favorites
router.get('/', async (req, res) => {
  try {
    const favorites = await Favorite.find().sort({ createdAt: -1 });
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST add favorite
router.post('/', async (req, res) => {
  try {
    const { pizzaId, name, pizzeria, available } = req.body;

    if (!pizzaId || !name) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const exists = await Favorite.findOne({ pizzaId });
    if (exists) {
      return res.status(409).json({ error: 'Already saved' });
    }

    const fav = new Favorite({ pizzaId, name, pizzeria, available });
    await fav.save();

    res.status(201).json(fav);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE a favorite
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Favorite.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });

    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
