/**
 * StarRating Component - Display or interactive star rating
 */
import { Star } from 'lucide-react';

export default function StarRating({
  rating = 0,
  maxStars = 5,
  size = 16,
  interactive = false,
  onRate,
  className = '',
}) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < Math.floor(rating);
        const half = !filled && i < rating;

        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate?.(i + 1)}
            className={`
              ${interactive ? 'cursor-pointer hover:scale-125 transition-transform' : 'cursor-default'}
              disabled:cursor-default
            `}
          >
            <Star
              size={size}
              className={`
                transition-colors duration-200
                ${filled ? 'fill-gold-400 text-gold-400' : ''}
                ${half ? 'fill-gold-400/50 text-gold-400' : ''}
                ${!filled && !half ? 'fill-gray-200 text-gray-200' : ''}
                ${interactive ? 'hover:fill-gold-400 hover:text-gold-400' : ''}
              `}
            />
          </button>
        );
      })}
      {rating > 0 && !interactive && (
        <span className="ml-1.5 text-sm text-gray-500 font-medium">
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
}
