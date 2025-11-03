import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './RestaurantList.css';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        // Use backend API instead of direct Google Places call
        const response = await axios.get('http://localhost:5000/api/restaurants/nearby');
        setRestaurants(response.data.results);
        setFilteredRestaurants(response.data.results);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
        setError('Failed to load restaurants. Please try again later.');
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  useEffect(() => {
    let filtered = restaurants;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.vicinity.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(restaurant => {
        // More inclusive categorization based on restaurant types and names
        const types = restaurant.types || [];
        const name = restaurant.name.toLowerCase();

        // Check if it's any kind of food establishment
        const isFoodEstablishment = types.some(type =>
          ['restaurant', 'food', 'meal_takeaway', 'meal_delivery', 'bar', 'cafe', 'bakery'].includes(type)
        );

        switch (activeFilter) {
          case 'fine-dining':
            return (restaurant.price_level >= 3) ||
                   name.includes('fine') || name.includes('dining') || name.includes('steakhouse') ||
                   name.includes('italian') || name.includes('french') || name.includes('sushi') ||
                   name.includes('seafood') || name.includes('upscale') || name.includes('premier');
          case 'casual':
            return (restaurant.price_level <= 2 || !restaurant.price_level) ||
                   types.includes('bar') || types.includes('pub') || name.includes('pizza') ||
                   name.includes('burger') || name.includes('grill') || name.includes('taco') ||
                   name.includes('sandwich') || name.includes('diner') || name.includes('bistro') ||
                   isFoodEstablishment;
          case 'fast-food':
            return types.includes('meal_takeaway') || types.includes('fast_food') || types.includes('meal_delivery') ||
                   name.includes('mcdonald') || name.includes('burger king') || name.includes('kfc') ||
                   name.includes('subway') || name.includes('taco bell') || name.includes('wendy') ||
                   name.includes('chipotle') || name.includes('five guys') || name.includes('in-n-out') ||
                   name.includes('quick') || name.includes('express');
          case 'cafe':
            return types.includes('cafe') || types.includes('bakery') || types.includes('coffee_shop') ||
                   name.includes('cafe') || name.includes('coffee') || name.includes('starbucks') ||
                   name.includes('dunkin') || name.includes('bakery') || name.includes('donut') ||
                   name.includes('bagel') || name.includes('juice') || name.includes('smoothie');
          default:
            return true;
        }
      });
    }

    setFilteredRestaurants(filtered);
  }, [restaurants, searchTerm, activeFilter]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilter = (filter) => {
    setActiveFilter(filter);
  };

  const toggleFavorite = (restaurantId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(restaurantId)) {
        newFavorites.delete(restaurantId);
      } else {
        newFavorites.add(restaurantId);
      }
      return newFavorites;
    });
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="rating-star">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="rating-star">☆</span>);
    }
    return stars;
  };

  const renderPriceLevel = (priceLevel) => {
    if (!priceLevel) return 'N/A';
    return '$'.repeat(priceLevel);
  };

  if (error) {
    return (
      <div className="restaurant-list-container">
        <div className="container">
          <div className="error-container">
            <div className="alert alert-danger">{error}</div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="restaurant-list-container">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Finding great restaurants near you...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant-list-container">
      <div className="container">
        <div className="restaurant-header">
          <h2>🍽️ Nearby Restaurants</h2>
          <p>Discover amazing dining experiences in your area</p>
        </div>

        <div className="search-filter-section">
          <div className="search-input">
            <input
              type="text"
              placeholder="Search restaurants or locations..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${activeFilter === 'fine-dining' ? 'active' : ''}`}
              onClick={() => handleFilter('fine-dining')}
            >
              Fine Dining
            </button>
            <button
              className={`filter-btn ${activeFilter === 'casual' ? 'active' : ''}`}
              onClick={() => handleFilter('casual')}
            >
              Casual
            </button>
            <button
              className={`filter-btn ${activeFilter === 'fast-food' ? 'active' : ''}`}
              onClick={() => handleFilter('fast-food')}
            >
              Fast Food
            </button>
            <button
              className={`filter-btn ${activeFilter === 'cafe' ? 'active' : ''}`}
              onClick={() => handleFilter('cafe')}
            >
              Cafe
            </button>
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="no-results">
            <div className="no-results-content">
              <h3>🔍 No restaurants found</h3>
              <p>No restaurants match your current search and filter criteria.</p>
              <div className="no-results-actions">
                <button
                  className="btn-clear-search"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveFilter('all');
                  }}
                >
                  Clear Search & Filters
                </button>
                <div className="quick-search">
                  <p>Try searching for:</p>
                  <div className="quick-search-tags">
                    <button onClick={() => setSearchTerm('pizza')}>Pizza</button>
                    <button onClick={() => setSearchTerm('burger')}>Burger</button>
                    <button onClick={() => setSearchTerm('coffee')}>Coffee</button>
                    <button onClick={() => setSearchTerm('italian')}>Italian</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="restaurant-grid">
            {filteredRestaurants.map(restaurant => (
              <div key={restaurant.place_id} className="restaurant-card">
                <div className="restaurant-image"></div>
                <div className="restaurant-content">
                  <h3 className="restaurant-name">{restaurant.name}</h3>

                  <div className="restaurant-rating">
                    <div className="rating-stars">
                      {renderStars(restaurant.rating || 0)}
                    </div>
                    <span className="rating-text">
                      {restaurant.rating ? `${restaurant.rating}/5` : 'No rating'}
                    </span>
                  </div>

                  <div className="restaurant-info">
                    <p className="restaurant-address">{restaurant.vicinity}</p>
                    <div className="restaurant-details">
                      <span className="restaurant-price">
                        {renderPriceLevel(restaurant.price_level)}
                      </span>
                      <span className="restaurant-distance">
                        ~1.2 km
                      </span>
                    </div>
                  </div>

                  <div className="restaurant-actions">
                    <Link to={`/restaurant/${restaurant.place_id}`} className="btn-view-details">
                      View Details
                    </Link>
                    <button
                      className="btn-favorite"
                      onClick={() => toggleFavorite(restaurant.place_id)}
                      title={favorites.has(restaurant.place_id) ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      {favorites.has(restaurant.place_id) ? '❤️' : '🤍'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantList;
