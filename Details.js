import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import ReviewList from './ReviewList';
import ReviewForm from './ReviewForm';

const Details = ({ type }) => {
  const { id } = useParams();
  const location = useLocation();
  const itemType = type || (location.pathname.includes('/movie/') ? 'movie' : 'restaurant');
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        let response;
        if (itemType === 'movie') {
          // Use backend API instead of direct TMDB call
          response = await axios.get(`http://localhost:5000/api/movies/${id}`);
        } else if (itemType === 'restaurant') {
          // Use backend API instead of direct Google Places call
          response = await axios.get(`http://localhost:5000/api/restaurants/${id}`);
        }
        setItem(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching details:', error);
        setError('Failed to load item details. Please try again later.');
        setLoading(false);
      }
    };

    fetchDetails();
  }, [itemType, id]);

  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;

  if (loading) {
    return <div className="container mt-5"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>;
  }

  if (!item) {
    return <div className="container mt-5"><p>Item not found.</p></div>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8">
          <h2>{itemType === 'movie' ? item.title : item.name}</h2>
          {itemType === 'movie' ? (
            <>
              <img
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={item.title}
                className="img-fluid mb-3"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'; }}
              />
              <p><strong>Overview:</strong> {item.overview}</p>
              <p><strong>Rating:</strong> {item.vote_average}/10</p>
              <p><strong>Release Date:</strong> {item.release_date}</p>
            </>
          ) : (
            <>
              <p><strong>Address:</strong> {item.formatted_address}</p>
              <p><strong>Rating:</strong> {item.rating}/5</p>
              <p><strong>Phone:</strong> {item.formatted_phone_number || 'N/A'}</p>
            </>
          )}
        </div>
        <div className="col-md-4">
          <ReviewForm itemId={id} itemType={itemType} />
        </div>
      </div>
      <ReviewList itemId={id} itemType={itemType} />
    </div>
  );
};

export default Details;
