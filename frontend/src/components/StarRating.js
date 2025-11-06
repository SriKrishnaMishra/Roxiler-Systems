import React, { useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';

const StarRating = ({ rating, onRate, disabled = false, size = 24 }) => {
  const [hover, setHover] = useState(null);
  const [currentRating, setCurrentRating] = useState(rating || 0);

  useEffect(() => {
    setCurrentRating(rating || 0);
  }, [rating]);

  const handleClick = (ratingValue) => {
    if (!disabled) {
      setCurrentRating(ratingValue);
      if (onRate) onRate(ratingValue);
    }
  };

  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => handleClick(ratingValue)}
              className="hidden"
              disabled={disabled}
            />
            <FaStar
              size={size}
              color={ratingValue <= (hover || currentRating) ? '#ffc107' : '#e4e5e9'}
              onMouseEnter={() => !disabled && setHover(ratingValue)}
              onMouseLeave={() => !disabled && setHover(null)}
              style={{ cursor: disabled ? 'default' : 'pointer' }}
              className="transition-colors"
            />
          </label>
        );
      })}
      {!disabled && (
        <span className="ml-2 text-gray-600">
          {currentRating ? `${currentRating} star${currentRating !== 1 ? 's' : ''}` : 'Rate'}
        </span>
      )}
    </div>
  );
};

export default StarRating;
