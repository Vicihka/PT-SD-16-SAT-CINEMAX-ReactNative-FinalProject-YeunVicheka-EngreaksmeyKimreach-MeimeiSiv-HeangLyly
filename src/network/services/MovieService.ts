import { TMDB_BACKDROP_URL, TMDB_IMAGE_URL, TMDB_READ_ACCESS_TOKEN } from "../../constants/ApiConfig";
import { logInfo } from "../../utils/logger";
import { Movie } from "../models/Movie";
import { TmdbCreditsResponse, TmdbListResponse, TmdbMovie } from "../models/Tmdb";

const Base_URL = "https://api.themoviedb.org/3/";
const cache = new Map<string, unknown>();

const request = async <T>(path: string): Promise<T> => {
  if (!TMDB_READ_ACCESS_TOKEN) {
    throw new Error("Please add TMDB token in src/constants/ApiConfig.ts");
  }

  const cachedData = cache.get(path);
  if (cachedData) {
    logInfo("tmdb", `CACHE ${path}`);
    return cachedData as T;
  }

  const startedAt = Date.now();
  const response = await fetch(`${Base_URL}${path}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
    },
  });

  const data: T = await response.json();
  logInfo("tmdb", `GET ${path}`, {
    status: response.status,
    durationMs: Date.now() - startedAt,
  });
  cache.set(path, data);
  return data;
};

const mapMovie = (item: TmdbMovie): Movie => {
  const year = item.release_date ? item.release_date.substring(0, 4) : "N/A";
  const genre = item.genres?.[0]?.name ?? "Movie";

  return {
    id: item.id,
    title: item.title,
    year,
    duration: item.runtime ? `${item.runtime} Minutes` : "-- Minutes",
    genre,
    rating: item.vote_average.toFixed(1),
    poster: item.poster_path ? `${TMDB_IMAGE_URL}${item.poster_path}` : "",
    backdrop: item.backdrop_path ? `${TMDB_BACKDROP_URL}${item.backdrop_path}` : "",
    description: item.overview,
  };
};

export const fetchNowPlayingMovies = async () => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    "movie/now_playing?language=en-US&page=1",
  );

  return response.results.map(mapMovie);
};

export const fetchPopularMovies = async () => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    "movie/popular?language=en-US&page=1",
  );

  return response.results.map(mapMovie);
};

export const fetchUpcomingMovies = async () => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    "movie/upcoming?language=en-US&page=1",
  );

  return response.results.map(mapMovie);
};

export const fetchTopRatedMovies = async () => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    "movie/top_rated?language=en-US&page=1",
  );

  return response.results.map(mapMovie);
};

export const searchMovies = async (query: string) => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    `search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`,
  );

  return response.results.map(mapMovie);
};

export const fetchMovieDetail = async (movieId: number) => {
  const response = await request<TmdbMovie>(`movie/${movieId}?language=en-US`);
  return mapMovie(response);
};

export const fetchMovieCast = async (movieId: number) => {
  const response = await request<TmdbCreditsResponse>(
    `movie/${movieId}/credits?language=en-US`,
  );

  return response.cast.slice(0, 6).map((item) => ({
    id: item.id,
    name: item.name,
    image: item.profile_path ? `${TMDB_IMAGE_URL}${item.profile_path}` : "",
  }));
};
