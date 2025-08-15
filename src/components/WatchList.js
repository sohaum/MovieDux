import '../styles.css'
import MovieCard from './MovieCard';

export default function WatchList({ movies,watchlist,addToWatchlist }) {
    return (
        <div>
            <h1 className='title'>Your Watchlist</h1>
            <div className="movies-grid">
                {watchlist.length === 0 ? (
                    <p className="no-movies">No movies in your watchlist.</p>
                ) : (
                    watchlist.map(movieId => {
                        const movie = movies.find(movie => movie.id === movieId);
                        return (
                            <MovieCard 
                                key={movie.id} 
                                movie={movie} 
                                addToWatchlist={addToWatchlist}
                                isWatchlisted={true}
                            />
                        );
                    })
                )}
            </div>
        </div>
    )
}