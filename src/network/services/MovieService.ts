import { TMDB_BACKDROP_URL, TMDB_IMAGE_URL, TMDB_READ_ACCESS_TOKEN } from "../../constants/ApiConfig";
import { logInfo } from "../../utils/logger";
import { Movie } from "../models/Movie";
import { TmdbCreditsResponse, TmdbGenreListResponse, TmdbListResponse, TmdbMovie, TmdbReviewsResponse } from "../models/Tmdb";

const Base_URL = "https://api.themoviedb.org/3/";
const cache = new Map<string, unknown>();

export type MovieListResult = {
  movies: Movie[];
  page: number;
  totalPages: number;
};

export type MovieReview = {
  id: string;
  author: string;
  content: string;
  rating: string;
};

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

let genreMapCache: Map<number, string> | null = null;

const getGenreMap = async () => {
  if (genreMapCache) {
    return genreMapCache;
  }

  const response = await request<TmdbGenreListResponse>(
    "genre/movie/list?language=en-US",
  );
  genreMapCache = new Map(
    response.genres.map((genre) => [genre.id, genre.name]),
  );

  return genreMapCache;
};

const mapMovie = (item: TmdbMovie, genreMap?: Map<number, string>): Movie => {
  const year = item.release_date ? item.release_date.substring(0, 4) : "N/A";
  const genre =
    item.genres?.[0]?.name ??
    (item.genre_ids?.[0] ? genreMap?.get(item.genre_ids[0]) : undefined) ??
    "Movie";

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

const mapMovieList = async (
  response: TmdbListResponse<TmdbMovie>,
): Promise<MovieListResult> => {
  const genreMap = await getGenreMap();

  return {
    movies: response.results.map((item) => mapMovie(item, genreMap)),
    page: response.page,
    totalPages: response.total_pages,
  };
};

export const fetchNowPlayingMovies = async (page = 1) => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    `movie/now_playing?language=en-US&page=${page}`,
  );

  return await mapMovieList(response);
};

export const fetchPopularMovies = async (page = 1) => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    `movie/popular?language=en-US&page=${page}`,
  );

  return await mapMovieList(response);
};

export const fetchUpcomingMovies = async (page = 1) => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    `movie/upcoming?language=en-US&page=${page}`,
  );

  return await mapMovieList(response);
};

export const fetchTopRatedMovies = async (page = 1) => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    `movie/top_rated?language=en-US&page=${page}`,
  );

  return await mapMovieList(response);
};

export const searchMovies = async (query: string, page = 1) => {
  const response = await request<TmdbListResponse<TmdbMovie>>(
    `search/movie?query=${encodeURIComponent(query)}&language=en-US&page=${page}`,
  );

  return await mapMovieList(response);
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

export const fetchMovieReviews = async (movieId: number) => {
  const response = await request<TmdbReviewsResponse>(
    `movie/${movieId}/reviews?language=en-US&page=1`,
  );

  return response.results.slice(0, 5).map((item): MovieReview => ({
    id: item.id,
    author: item.author,
    content: item.content,
    rating: item.author_details.rating
      ? item.author_details.rating.toFixed(1)
      : "N/A",
  }));
};
