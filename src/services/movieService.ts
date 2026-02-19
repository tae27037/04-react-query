import axios from "axios";
import type { Movie } from "../types/movie";

export interface TmdbSearchResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface FetchMoviesResult {
  movies: Movie[];
  totalPages: number;
}

export async function fetchMovies(
  query: string,
  page: number,
): Promise<FetchMoviesResult> {
  const token = import.meta.env.VITE_TMDB_TOKEN as string | undefined;
  if (!token) throw new Error("Missing VITE_TMDB_TOKEN");

  const response = await axios.get<TmdbSearchResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query,
        page,
        include_adult: false,
        language: "en-US",
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return {
    movies: response.data.results,
    totalPages: response.data.total_pages,
  };
}
