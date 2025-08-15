import './styles.css';
import './App.css';
import { useEffect, useState } from "react";
import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom';
import WatchList from './components/WatchList';
import Header from './components/Header';
import Footer from './components/Footer';
import MoviesGrid from './components/MoviesGrid';

function App() {
    const [movies, setMovies] = useState([]);
    const [watchlist, setWatchlist] = useState([]);
  
    useEffect(() => {
        fetch("movies.json")
        .then(response => response.json())
        .then(data => setMovies(data))
    }, []);

    
    const addToWatchlist = (movieId) => {
      setWatchlist(prev =>
        prev.includes(movieId)
          ? prev.filter(id => id !== movieId) // remove
          : [...prev, movieId]               // add
      );
    };


    return (
      <div className="App">
        <div className="container">
          <Header />
          <Router>
            <nav>
              <ul className="nav-links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/watchlist">Watchlist</Link>
                </li>
              </ul>
            </nav>
            <Routes>
              <Route path="/" element={<MoviesGrid movies={movies} watchlist={watchlist} addToWatchlist={addToWatchlist} />} />
              <Route path="/watchlist" element={<WatchList watchlist={watchlist} movies={movies} addToWatchlist={addToWatchlist} />} />
            </Routes>
          </Router>
        </div>
        <Footer />
      </div>
    );
}

export default App;
