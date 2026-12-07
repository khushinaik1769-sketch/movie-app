import "../styles/modal.css";

function Modal({ movie, onClose }) {
  if (!movie) return null;
  return (
        <div className="modal-overlay" onClick={onClose}>
    <div
      className="movie-modal"
      onClick={(e) => e.stopPropagation()}
    >
     <button className="close-btn" onClick={onClose}>
          ✕
        </button>
        <div className="modal-content">
          <div className="modal-poster">
            <img
                  src={movie.Poster}
          alt={movie.Title}
          />
          </div>
          <div className="modal-info">
        <h2>{movie.Title}</h2>
            <div className="modal-meta">
          <span>📅 {movie.Year}</span>
          <span>⭐ {movie.imdbRating || "N/A"}</span>
        <span>🎬 {movie.Runtime || "N/A"}</span>
        </div>
          <p>
          <strong>Genre:</strong>{" "}
             {movie.Genre || "N/A"}
          </p>
            <p>
         <strong>Language:</strong>{" "}
         {movie.Language || "N/A"}
            </p>
            <p>
              <strong>Released:</strong>{" "}
              {movie.Released || "N/A"}
            </p>
            <p className="plot">
              {movie.Plot || "No plot available."}
            </p>
            <div className="rating">
              ⭐ IMDb Rating: {movie.imdbRating || "N/A"}
            </div>

            <button
              className="close-modal-btn"
              onClick={onClose}
            >
              Close
         </button>
     </div>
    </div>
   </div>
    </div>
  );
}
export default Modal;