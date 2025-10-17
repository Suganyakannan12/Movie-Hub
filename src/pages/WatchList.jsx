import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const genreMap = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(saved);
    setFilteredMovies(saved);
  }, []);

  const handleGenreChange = (e) => {
    const genre = e.target.value;
    setSelectedGenre(genre);

    if (genre === "All") {
      setFilteredMovies(watchlist);
    } else {
      const filtered = watchlist.filter((movie) =>
        movie.genre_ids?.some((id) => genreMap[id] === genre)
      );
      setFilteredMovies(filtered);
    }
  };

  const clearWatchlist = () => {
    localStorage.removeItem("watchlist");
    setWatchlist([]);
    setFilteredMovies([]);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-start p-6 pt-32">
      {/* Title and Clear Button */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-center">My Watchlist ❤️</h1>
        {watchlist.length > 0 && (
          <button
            onClick={clearWatchlist}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Genre Filter */}
      <div className="mb-6 flex items-center justify-center gap-2">
        <label className="mr-2 font-semibold">Filter by Genre:</label>
        <select
          value={selectedGenre}
          onChange={handleGenreChange}
          className="bg-gray-800 p-2 rounded"
        >
          <option>All</option>
          {Object.values(genreMap).map((genre) => (
            <option key={genre}>{genre}</option>
          ))}
        </select>
      </div>

      {/* Movie Grid */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-lg text-center mt-8">
          No movies found for this genre.
        </p>
      )}
    </div>
  );
};

export default Watchlist;