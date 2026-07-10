import "../styles/Home.css";
import "../styles/SearchBar.css";
import "../styles/MovieCard.css";


import { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
// import { searchMovies } from "../services/api";
import { searchMovies } from "../services/api";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleSearch() {
    if (!searchTerm.trim()) return;

    setLoading(true);

    setError("");

    try {
      const results = await searchMovies(searchTerm);

      setMovies(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="home">

      <h1>MOVIES SEARCH</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
      />

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {!loading &&
        movies.length === 0 &&
        searchTerm &&
        !error && (
          <h2>No movies found.</h2>
        )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>

    </div>
  );
}

export default Home;