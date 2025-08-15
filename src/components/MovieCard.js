import React from "react";
import '../styles.css';

export default function MovieCard({ movie, isWatchlisted, addToWatchlist }) {
    const handleError = (e) => {
        e.target.src = 'images/default.jpg'; 
        e.target.alt = 'Default Movie Poster';
    }

    const getRatingClass = (rating) => {
        if (rating >= 8) return 'high-rating';
        else if (rating >= 5) return 'medium-rating';
        else return 'low-rating';
    }

    return (
        <div key={movie.id} className="movie-card">
            <img 
                src={`images/${movie.image}`} 
                alt={movie.title}
                onError={handleError}
            />
            <div className="movie-card-info">
                <h3 className="movie-card-title">{movie.title}</h3>
                <div>
                    <span className="movie-card-genre">{movie.genre}</span>
                    <span className={`movie-card-rating ${getRatingClass(movie.rating)}`}>
                        {movie.rating}
                    </span>
                </div>
                <label className="switch">
                    <input
                        type="checkbox"
                        checked={isWatchlisted}
                        onChange={() => addToWatchlist(movie.id)}
                    >    
                    </input>
                    <span className="slider">
                        <span className="slider-label">
                            {isWatchlisted ? "Remove from Watchlist" : "Add to Watchlist"}
                        </span>
                    </span>
                </label>
            </div>
        </div>
    )
}
