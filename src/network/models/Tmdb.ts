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

export interface TmdbGenreListResponse {
  genres: {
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

export interface TmdbReviewsResponse {
  results: {
    id: string;
    author: string;
    content: string;
    author_details: {
      rating: number | null;
    };
  }[];
}
