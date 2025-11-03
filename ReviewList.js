import React, { useState, useEffect } from 'react';
import { db } from '../Firebase';
import { collection, query, where, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import './ReviewList.css';

const ReviewList = ({ itemId, itemType }) => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    let q;
    if (itemId && itemType) {
      q = query(collection(db, 'reviews'), where('itemId', '==', itemId), where('itemType', '==', itemType));
    } else {
      q = collection(db, 'reviews');
    }
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const reviewsData = [];
      querySnapshot.forEach((doc) => {
        reviewsData.push({ id: doc.id, ...doc.data() });
      });
      setReviews(reviewsData);
    });

    return () => unsubscribe();
  }, [itemId, itemType]);

  const handleDelete = async (reviewId) => {
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
    } catch (error) {
      console.error('Error deleting review:', error);
    }
  };

  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <span key={star} className={`rating-star ${star <= rating ? 'active' : ''}`}>
        ★
      </span>
    ));
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="reviews-section">
      <h3>Community Reviews</h3>
      {reviews.length === 0 ? (
        <div className="no-reviews">
          <p>No reviews yet. Be the first to review!</p>
        </div>
      ) : (
        reviews.map(review => (
          <div key={review.id} className="review-card">
            <div className="review-rating">
              <div className="rating-stars">
                {renderStars(review.rating)}
              </div>
              <span className="rating-text">{review.rating}/5</span>
            </div>
            <p className="review-comment">"{review.comment}"</p>
            <div className="review-meta">
              <div>
                <span className="review-author">By: {review.userName || 'Anonymous'}</span>
                {review.timestamp && (
                  <span className="review-date"> • {formatDate(review.timestamp)}</span>
                )}
              </div>
              <button className="btn btn-delete" onClick={() => handleDelete(review.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewList;
