import React from 'react';
import MovieList from './components/MovieList';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center py-8">🎬 Movie Recommendations</h1>
      <MovieList />
    </div>
  );
};

export default App;
