import React from 'react';

const MovieCard = ({ title, rating, isTrending, poster, footer }) => {
  const renderStars = (count) => {
    return '⭐'.repeat(Math.floor(count));
  };

  return (
    <div className="w-72 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={poster} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">{title}</h2>
          {isTrending && (
            <span className="text-red-500 text-xl" title="Trending">
              🔥
            </span>
          )}
        </div>
        <p className="mt-2 text-yellow-500 text-lg">
          {renderStars(rating)} <span className="text-sm text-gray-500 ml-1">({rating})</span>
        </p>
        {footer && <div className="mt-4">{footer}</div>}
      </div>
    </div>
  );
};

export default MovieCard;
