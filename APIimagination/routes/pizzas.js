const express = require('express');
const axios = require('axios');
const router = express.Router();

const YELP_API_KEY = process.env.YELP_API_KEY;
const YELP_BASE_URL = 'https://api.yelp.com/v3/businesses/search';

// GET all pizzas (default search)
router.get('/', async (req, res) => {
  try {
    const response = await axios.get(YELP_BASE_URL, {
      headers: {
        Authorization: `Bearer ${YELP_API_KEY}`,
      },
      params: {
        term: 'pizza',
        location: 'San Francisco, CA', // Change to your preferred location
        limit: 20,
      },
    });

    // Transform Yelp data to match your frontend format
    const pizzas = response.data.businesses.map((business) => ({
      id: business.id,
      name: business.name,
      pizzeria: business.name,
      available: !business.is_closed,
      rating: business.rating,
      price: business.price,
      image: business.image_url,
      address: business.location.address1,
      phone: business.phone,
      url: business.url,
    }));

    res.json({ pizzas });
  } catch (err) {
    console.error('Yelp API error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to fetch pizzas from Yelp' });
  }
});

// GET search pizzas
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    
    const response = await axios.get(YELP_BASE_URL, {
      headers: {
        Authorization: `Bearer ${YELP_API_KEY}`,
      },
      params: {
        term: query || 'pizza',
        location: 'San Francisco, CA', // Change to your preferred location
        categories: 'pizza',
        limit: 20,
      },
    });

    const pizzas = response.data.businesses.map((business) => ({
      id: business.id,
      name: business.name,
      pizzeria: business.name,
      available: !business.is_closed,
      rating: business.rating,
      price: business.price,
      image: business.image_url,
      address: business.location.address1,
      phone: business.phone,
      url: business.url,
    }));

    res.json({ pizzas });
  } catch (err) {
    console.error('Yelp API error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to search pizzas' });
  }
});

module.exports = router;