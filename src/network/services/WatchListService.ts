import AsyncStorage from "@react-native-async-storage/async-storage";
import { Movie } from "../models/Movie";

const WATCH_LIST_KEY = "watch_list_movies";

export const getWatchList = async (): Promise<Movie[]> => {
  const data = await AsyncStorage.getItem(WATCH_LIST_KEY);
  return data ? JSON.parse(data) : [];
};

export const isMovieInWatchList = async (movieId: number) => {
  const movies = await getWatchList();
  return movies.some((item) => item.id === movieId);
};

export const toggleWatchListMovie = async (movie: Movie) => {
  const movies = await getWatchList();
  const isSaved = movies.some((item) => item.id === movie.id);
  const nextMovies = isSaved
    ? movies.filter((item) => item.id !== movie.id)
    : [movie, ...movies];

  await AsyncStorage.setItem(WATCH_LIST_KEY, JSON.stringify(nextMovies));
  return !isSaved;
};

export const clearWatchList = async () => {
  await AsyncStorage.removeItem(WATCH_LIST_KEY);
};
