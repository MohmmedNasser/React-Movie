import { useEffect, useState } from "react";
import { MovieContext } from "./MovieContext";
import type { Movie } from "../types/movies";
import type { ReactNode } from "react";

export const MovieProvider = ({ children }: { children: ReactNode }) => {
    // const [favorites, setFavorites] = useState<Movie[]>([]);

    const [favorites, setFavorites] = useState<Movie[]>(() => {
        const storeFavs = localStorage.getItem("favorites");
        return storeFavs ? JSON.parse(storeFavs) : [];
    });

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (movie: Movie) => {
        setFavorites((prev) => [...prev, movie]);
    };

    const removeFromFavorites = (movieId: number) => {
        setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
    };

    const isFavorite = (movieId: number) => {
        return favorites.some((movie) => movie.id === movieId);
    };

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
    };

    return (
        <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
    );
};
