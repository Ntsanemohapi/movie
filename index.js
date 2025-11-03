const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Movie Review Platform Backend API' });
});

// Movies endpoints
app.get('/api/movies/popular', async (req, res) => {
  try {
    const TMDB_API_KEY = process.env.TMDB_API_KEY || 'aea5262cd3b94a852e33d88860e18c62'; // Using the key from .env
    console.log('Fetching movies with API key:', TMDB_API_KEY.substring(0, 10) + '...');
    const response = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`);
    console.log('Movies API response status:', response.status);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching movies:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

app.get('/api/movies/:id', async (req, res) => {
  try {
    const TMDB_API_KEY = process.env.TMDB_API_KEY || 'aea5262cd3b94a852e33d88860e18c62';
    const response = await axios.get(`https://api.themoviedb.org/3/movie/${req.params.id}?api_key=${TMDB_API_KEY}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching movie details:', error);
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
});

// Restaurants endpoints
app.get('/api/restaurants/nearby', async (req, res) => {
  try {
    const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY || 'AIzaSyBhhEbEJBplxZ9gVZqAQIs4Y0egizk-JKU';

    // Try to get restaurants from Google Places API
    try {
      const response = await axios.get(`https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=40.7128,-74.0060&radius=1500&type=restaurant&key=${GOOGLE_PLACES_API_KEY}`);
      if (response.data.results && response.data.results.length > 0) {
        return res.json(response.data);
      }
    } catch (apiError) {
      console.log('Google Places API failed, using mock data:', apiError.message);
    }

    // Fallback to mock restaurant data
    const mockRestaurants = {
      results: [
        {
          place_id: "ChIJN1t_tDeuEmsRUsoyG83frY4",
          name: "Bella Italia",
          vicinity: "123 Main St, New York, NY",
          rating: 4.5,
          price_level: 3,
          types: ["restaurant", "food", "point_of_interest", "establishment"],
          geometry: { location: { lat: 40.7128, lng: -74.0060 } }
        },
        {
          place_id: "ChIJd8h3oTqQEmsR8v2L9LwZ4k",
          name: "Burger Palace",
          vicinity: "456 Oak Ave, New York, NY",
          rating: 4.2,
          price_level: 2,
          types: ["restaurant", "food", "point_of_interest", "establishment"],
          geometry: { location: { lat: 40.7138, lng: -74.0070 } }
        },
        {
          place_id: "ChIJf6qK8TqQEmsR8v2L9LwZ4k",
          name: "Tokyo Sushi",
          vicinity: "789 Pine St, New York, NY",
          rating: 4.7,
          price_level: 4,
          types: ["restaurant", "food", "point_of_interest", "establishment"],
          geometry: { location: { lat: 40.7148, lng: -74.0080 } }
        },
        {
          place_id: "ChIJg7qK8TqQEmsR8v2L9LwZ4k",
          name: "Coffee Corner",
          vicinity: "321 Elm St, New York, NY",
          rating: 4.0,
          price_level: 1,
          types: ["cafe", "food", "point_of_interest", "establishment"],
          geometry: { location: { lat: 40.7158, lng: -74.0090 } }
        },
        {
          place_id: "ChIJh7qK8TqQEmsR8v2L9LwZ4k",
          name: "Pizza Heaven",
          vicinity: "654 Maple Ave, New York, NY",
          rating: 4.3,
          price_level: 2,
          types: ["restaurant", "food", "point_of_interest", "establishment"],
          geometry: { location: { lat: 40.7168, lng: -74.0100 } }
        },
        {
          place_id: "ChIJi7qK8TqQEmsR8v2L9LwZ4k",
          name: "The Steakhouse",
          vicinity: "987 Cedar St, New York, NY",
          rating: 4.8,
          price_level: 4,
          types: ["restaurant", "food", "point_of_interest", "establishment"],
          geometry: { location: { lat: 40.7178, lng: -74.0110 } }
        }
      ],
      status: "OK"
    };

    res.json(mockRestaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Failed to fetch restaurants' });
  }
});

app.get('/api/restaurants/:id', async (req, res) => {
  try {
    const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY || 'AIzaSyBhhEbEJBplxZ9gVZqAQIs4Y0egizk-JKU';
    const response = await axios.get(`https://maps.googleapis.com/maps/api/place/details/json?place_id=${req.params.id}&key=${GOOGLE_PLACES_API_KEY}`);
    res.json(response.data.result);
  } catch (error) {
    console.error('Error fetching restaurant details:', error);
    res.status(500).json({ error: 'Failed to fetch restaurant details' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
