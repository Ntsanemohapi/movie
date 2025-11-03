import React, { useState } from 'react';
import { db } from '../Firebase';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import './ReviewForm.css';

const ReviewForm = ({ itemId, itemType, reviewToEdit = null }) => {
  const [rating, setRating] = useState(reviewToEdit ? reviewToEdit.rating : 5);
  const [comment, setComment] = useState(reviewToEdit ? reviewToEdit.comment : '');
  const [userName, setUserName] = useState(reviewToEdit ? reviewToEdit.userName : '');
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const reviewData = {
        itemId,
        itemType,
        rating: parseInt(rating),
        comment,
        userName,
        timestamp: new Date()
      };

      if (reviewToEdit) {
        await updateDoc(doc(db, 'reviews', reviewToEdit.id), reviewData);
      } else {
        await addDoc(collection(db, 'reviews'), reviewData);
      }

      // Reset form
      setRating(5);
      setComment('');
      setUserName('');
    } catch (error) {
      console.error('Error saving review:', error);
    }
  };

  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= (hoveredRating || rating) ? 'active' : ''}`}
        onClick={() => setRating(star)}
        onMouseEnter={() => setHoveredRating(star)}
        onMouseLeave={() => setHoveredRating(0)}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="review-form-container">
      <h5 className="card-title">{reviewToEdit ? 'Edit Review' : 'Add Your Review'}</h5>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="userName" className="form-label">Your Name</label>
          <input
            type="text"
            className="form-control"
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Rating</label>
          <div className="rating-stars">
            {renderStars()}
          </div>
          <small className="text-muted">Click the stars to rate</small>
        </div>
        <div className="mb-4">
          <label htmlFor="comment" className="form-label">Your Review</label>
          <textarea
            className="form-control"
            id="comment"
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this movie/restaurant..."
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-submit">
          {reviewToEdit ? 'Update Review' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
