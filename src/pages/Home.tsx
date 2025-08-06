import "../css/Home.css";
import MovieCard from "../components/MovieCard";
import type { Movie } from "../types/movies";
import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../services/api";

const Home = () => {
    // const movies = [
    //     {
    //         id: 1,
    //         title: "Guardians of the Galaxy Vol. 3",
    //         release_data: "2020",
    //     },
    //     {
    //         id: 2,
    //         title: "Spider-Man: Across the Spider-Verse",
    //         release_data: "2023",
    //     },
    //     {
    //         id: 3,
    //         title: "John Wick: Chapter 4",
    //         release_data: "2022",
    //     },
    // ];

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const loadPopularMovies = async () => {
        try {
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
        } catch (err) {
            console.error(err);
            setError("Failed to load movies...");
        } finally {
            setLoading(false);
            setError(null);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        if (loading) return;
        setLoading(true);

        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
        } catch (err) {
            console.error(err);
            setError("Failed to search movies...");
        } finally {
            setError(null);
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPopularMovies();
    }, []);

    useEffect(() => {
        if (searchQuery === "") {
            loadPopularMovies();
        }
    }, [searchQuery]);

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for movies..."
                    className="search-input"
                />

                <button type="submit" className="search-button">
                    Search
                </button>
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
