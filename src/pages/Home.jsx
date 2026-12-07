import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Card from "../components/Card";
import Modal from "../components/Modal";
import Footer from "../components/Footer";
import {
  fetchMovies,
  fetchMovieDetails,
} from "../services/api";
import "../styles/home.css";
function Home() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    loadMovies("avengers");
  }, []);
  async function loadMovies(name) {
    try {
      setLoading(true);
      setError("");
      const data = await fetchMovies(name);
      if (data.length === 0) {
        setError("No Movies Found");
      }
      setMovies(data);
    } catch (err) {
      setError("Something Went Wrong");
    } finally {
      setLoading(false);
    }
  }
  async function openModal(id) {
    const movie = await fetchMovieDetails(id);
    setSelectedMovie(movie);
  }
  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar onSearch={loadMovies} />
      {loading && (
        <h2 className="message">
          Loading...
        </h2>
      )}
      {error && (
        <h2 className="message">
          {error}
        </h2>
      )}
      <div className="movie-container">
        {movies.map((movie) => (
          <Card
        key={movie.imdbID}
        movie={movie}
         onView={openModal}
          />
        ))}
      </div>
    <Modal
        movie={selectedMovie}
     onClose={() => setSelectedMovie(null)}
      />
    <Footer />
  </>
  );
}
export default Home;