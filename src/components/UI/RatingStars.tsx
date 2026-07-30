import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'react-feather';

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
  size?: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ 
  rating, 
  maxRating = 5, 
  onRatingChange,
  readonly = false,
  size = 20
}) => {
  const handleClick = (index: number) => {
    if (!readonly && onRatingChange) {
      onRatingChange(index + 1);
    }
  };

  return (
    <div className="flex gap-1">
      {Array.from({ length: maxRating }, (_, index) => (
        <motion.button
          key={index}
          onClick={() => handleClick(index)}
          className={`transition-colors ${
            readonly ? 'cursor-default' : 'cursor-pointer hover:text-gold-400'
          } ${index < rating ? 'text-gold-500' : 'text-gray-500'}`}
          disabled={readonly}
          whileTap={readonly ? {} : { scale: 0.9 }}
        >
          <Star size={size} fill={index < rating ? 'currentColor' : 'none'} />
        </motion.button>
      ))}
    </div>
  );
};

export default RatingStars;
