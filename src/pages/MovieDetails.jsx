import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch((err) => console.error("Error fetching movie details:", err));
  }, [id]);

  if (!movie) {
    return <div className="text-center text-white mt-20">Loading...</div>;
  }

  return (
    <div className="bg-gray-900 min-h-screen text-white p-4">
      <Link to="/" className="text-gray-400 hover:text-white">
        ← Back
      </Link>

      <div className="flex flex-col md:flex-row mt-6 gap-6">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-1/3 rounded-lg shadow-lg"
        />

        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-gray-400">{movie.release_date}</p>
          <p className="text-yellow-400">⭐ {movie.vote_average}/10</p>
          <p className="text-gray-300 leading-relaxed">{movie.overview}</p>

          {movie.genres && (
            <div className="flex flex-wrap gap-2 mt-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 bg-gray-700 rounded-full text-sm"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;