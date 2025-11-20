import React, { useEffect, useState } from 'react';
import MoviesList from './components/MoviesList';

const App = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8080';
        fetch(`${apiUrl}/movies`)
            .then((res) => {
                if (!res.ok) throw new Error('Network response not ok');
                return res.json();
            })
            .then((data) => setMovies(data))
            .catch((err) => {
                console.error('Error fetching movies:', err);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="app-container">
            <h1>myFlix</h1>
            {loading ? <p>Loading movies…</p> : <MoviesList movies={movies} />}
        </div>
    );
};

export default App;
