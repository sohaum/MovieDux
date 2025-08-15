import { useState } from "react";
import '../styles.css';
import MovieCard from "./MovieCard";

export default function MoviesGrid({ movies,watchlist,addToWatchlist }) {
    
    const [searchTerm, setSearchTerm] = useState("");

    const [genre, setGenre] = useState("All Genres");
    const [rating, setRating] = useState("All Ratings");

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    }

    const handleGenreChange = (e) => {
        setGenre(e.target.value);
    }

    const handleRatingChange = (e) => {
        setRating(e.target.value);
    }

    const matchesGenre = (movie,genre) => {
        return genre === "All Genres" || movie.genre.toLowerCase()===genre.toLowerCase();
    }

    const matchesSearchTerm = (movie,searchTerm) => {
        return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    }

    const matchesRating = (movie,rating) => {
        if (rating === "All Ratings") return true;
        else if (rating === "High") return movie.rating >= 8;
        else if (rating === "Medium") return movie.rating >= 5 && movie.rating < 8;
        else if (rating === "Low") return movie.rating < 5;
        else return true
    }

    const filteredMovies = movies.filter(movie =>
        matchesGenre(movie, genre) &&
        matchesSearchTerm(movie, searchTerm) &&
        matchesRating(movie, rating)
    )

    return (
        <div>
            <input 
                type="text"
                className="search-input"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={handleSearchChange}
            />
            <div className="filter-bar">
                <div className="filter-slot">
                    <label htmlFor="genre">Genre:</label>
                    <select
                        className="filter-dropdown"
                        id="genre" 
                        value={genre} 
                        onChange={handleGenreChange}
                    >
                        <option value="All Genres">All Genres</option>
                        <option value="Action">Action</option>
                        <option value="Comedy">Comedy</option>
                        <option value="Drama">Drama</option>
                        <option value="Horror">Horror</option>
                    </select>
                </div>
                <div className="filter-slot">
                    <label htmlFor="rating">Rating:</label>
                    <select
                        className="filter-dropdown"
                        id="rating" 
                        value={rating} 
                        onChange={handleRatingChange}
                    >
                        <option value="All Ratings">All Ratings</option>
                        <option value="High">High (8+)</option>
                        <option value="Medium">Medium (5-7)</option>
                        <option value="Low">Low (0-4)</option>
                    </select>
                </div>
            </div>
            <h2 className="movie-heading">Movies List</h2>
            <div className="movies-grid">
                {filteredMovies.map(movie => (
                    <MovieCard 
                        movie={movie} 
                        key={movie.id} 
                        addToWatchlist={addToWatchlist}
                        isWatchlisted={watchlist.includes(movie.id)}
                    />
                ))}
            </div>
        </div>
    );
}
