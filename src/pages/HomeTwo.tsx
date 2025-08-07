import "../css/Home.css";
import MovieCard from "../components/MovieCard";
import type { Movie } from "../types/movies";
import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

const Home = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const debouncedSearch = useDebounce(searchQuery, 500);

    const BASE_URL = import.meta.env.VITE_BASE_URL;
    const VITE_READ_ACCESS_TOKEN = import.meta.env.VITE_READ_ACCESS_TOKEN;

    const API_OPTION = {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${VITE_READ_ACCESS_TOKEN}`,
        },
    };

    const fetchMovies = async (query: string = "") => {
        try {
            const endpoint = query
                ? `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
                : `${BASE_URL}/movie/popular?language=en-US&page=1`;

            const response = await fetch(endpoint, API_OPTION);
            if (!response.ok) {
                throw new Error("Failed to load movies...");
            }
            const data = await response.json();
            setMovies(data.results || []);
        } catch (err) {
            console.error(err);
            setError("Failed to load movies...");
        } finally {
            setLoading(false);
            setError(null);
        }
    };

    useEffect(() => {
        fetchMovies(debouncedSearch);
    }, [debouncedSearch]);

    return (
        <div className="home">
            <form className="search-form">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for movies..."
                    className="search-input"
                />
            </form>
            {error && <div className="error-message">{error}</div>}
            {loading && <div className="loading">Loading...</div>}
            {movies && movies.length === 0 && !loading && !error && (
                <p className="no-found">No Movies Found</p>
            )}
            {
                <div className="movies-grid">
                    {movies.map((movie: Movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            }
        </div>
    );
};

export default Home;
