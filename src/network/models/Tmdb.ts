export interface TmdbListResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids?: number[];
  runtime?: number;
  genres?: {
    id: number;
    name: string;
  }[];
}

export interface TmdbCreditsResponse {
  cast: {
    id: number;
    name: string;
    profile_path: string | null;
  }[];
}
