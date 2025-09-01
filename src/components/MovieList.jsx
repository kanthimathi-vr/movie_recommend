import React from 'react';
import MovieCard from './MovieCard';

const movies = [
  {
    title: 'Oppenheimer',
    rating: 4.8,
    isTrending: true,
    poster: 'https://m.media-amazon.com/images/M/MV5BY2Y1ZTIyYzEtZjdlMC00ZjM1LWJkNGYtYjYxNDg1NWMzZTQ5XkEyXkFqcGdeQXVyMTY5NzkzNDA@._V1_FMjpg_UX1000_.jpg',
  },
  {
    title: 'Barbie',
    rating: 4.2,
    isTrending: true,
    poster: 'https://m.media-amazon.com/images/M/MV5BN2UwNzM2ODktZTA0NS00YTg1LTkwNTctYmQ3YzA5MzFiMzBkXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
  },
  {
    title: 'Inception',
    rating: 5,
    isTrending: false,
    poster: 'https://m.media-amazon.com/images/I/51ZDhGz2guL._AC_.jpg',
  },
  {
    title: 'Avengers: Endgame',
    rating: 4.5,
    isTrending: false,
    poster: 'https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg',
  },
];

const MovieList = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {movies.map((movie, index) => (
        <MovieCard
          key={index}
          {...movie}
          footer={
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Watch Now
            </button>
          }
        />
      ))}
    </div>
  );
};

export default MovieList;
