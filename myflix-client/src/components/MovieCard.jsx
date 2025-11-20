import React from 'react';
import PropTypes from 'prop-types';

const MovieCard = ({ movie }) => {
    return (
        <div className="movie-card" style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
            <h3>{movie.Title}</h3>
            <p>{movie.Description}</p>
            {movie.ImagePath ? (
                <img src={movie.ImagePath} alt={movie.Title} style={{ maxWidth: 200 }} />
            ) : null}
            <p><strong>Genre:</strong> {movie.Genre && movie.Genre.Name}</p>
            <p><strong>Director:</strong> {movie.Director && movie.Director.Name}</p>
        </div>
    );
};

MovieCard.propTypes = {
    movie: PropTypes.shape({
        _id: PropTypes.string,
        Title: PropTypes.string,
        Description: PropTypes.string,
        ImagePath: PropTypes.string,
        Genre: PropTypes.object,
        Director: PropTypes.object,
    }).isRequired,
};

export default MovieCard;
