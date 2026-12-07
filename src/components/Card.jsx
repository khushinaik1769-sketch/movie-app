import "../styles/card.css";
function Card({ movie, onView }) {
  return (
    <div className="movie-card">
      <div className="poster-container">
        <img
          src={movie.Poster}
          alt={movie.Title}
        />
        <button className="favorite-btn">
          ❤️
        </button>
      </div>
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <div className="movie-meta">
          <span>📅 {movie.Year}</span>
        </div>
        <button
          className="details-btn"
          onClick={() => onView(movie.imdbID)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}
export default Card;