require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const favoritesRouter = require('./routes/favorites');
const pizzasRouter = require('./routes/pizzas'); // ADD THIS LINE

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/favorites', favoritesRouter);
app.use('/pizzas', pizzasRouter); // ADD THIS LINE

app.get('/', (req, res) => {
  res.json({ message: 'Pizza Finder API is running' });
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));