import type { Movie } from "../types/movies";
import "../css/MovieCard.css";
import { useMovieContext } from "../hooks/useMovieContext";
import type { FormEvent } from "react";

type MovieCardProps = {
    movie: Movie;
};

const MovieCard = ({ movie }: MovieCardProps) => {
    const { isFavorite, addToFavorites, removeFromFavorites } =
        useMovieContext();

    const favorite = isFavorite(movie.id);

    const onFavoriteClick = (e: FormEvent) => {
        e.preventDefault();
        if (favorite) {
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
    };

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img
                    src={
                        movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
                            : "https://thumb.ac-illust.com/b1/b170870007dfa419295d949814474ab2_w.jpeg"
                    }
                    alt="sada"
                />
                <div className="movie-overlay">
                    <button
                        className={`favorite-btn ${favorite ? "active" : ""}`}
                        onClick={onFavoriteClick}
                    >
                        ‪‪❤︎‬
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date.split("-")[0]}</p>
            </div>
        </div>
    );
};

export default MovieCard;
