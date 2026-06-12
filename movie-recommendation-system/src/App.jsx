import { useState } from "react";
import "./App.css";
import movies from "./data/movies";

function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      genre === "" || movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  const recommendMovie = (movie) => {
    alert(
      `🎬 Recommended Movie\n\n${movie.title}\n⭐ Rating: ${movie.rating}\n🎭 Genre: ${movie.genre}`
    );
  };

  return (
    <div className="container">
      <h1 className="title">
        🎬 Movie Recommendation System
      </h1>

      <p className="subtitle">
        Discover movies based on genre and preferences
      </p>

      <div className="controls">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Action">Action</option>
          <option value="Romance">Romance</option>
        </select>
      </div>

      <h2 className="top-picks">
        ⭐ Top Picks For You
      </h2>

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <div className="card" key={movie.id}>
            <img
              src={movie.poster}
              alt={movie.title}
            />

            <h2>{movie.title}</h2>

            <p>🎭 {movie.genre}</p>

            <p>⭐ {movie.rating}</p>

            <button
              className="recommend-btn"
              onClick={() => recommendMovie(movie)}
            >
              Recommend
            </button>
          </div>
        ))}
      </div>

      <footer className="footer">
        Built with React | CodSoft AI Internship Project
      </footer>
    </div>
  );
}

export default App;