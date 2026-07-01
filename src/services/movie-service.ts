import { httpClient } from "./http-client";
import type { Genre, MovieDetail, MoviesResponse } from "@/types/movie";


export const movieService = {
  getNowPlaying: async (page = 1): Promise<MoviesResponse> => {
    const { data } = await httpClient.get("/movie/now_playing", {
      params: { page },
    });
    return data;
  },

  getTrending: async (): Promise<MoviesResponse> => {
    const { data } = await httpClient.get("/trending/movie/week");
    return data;
  },

  getPopular: async (page = 1): Promise<MoviesResponse> => {
    const { data } = await httpClient.get("/movie/popular", {
      params: { page },
    });
    return data;
  },

  getDetail: async (id: number): Promise<MovieDetail> => {
    const { data } = await httpClient.get(`/movie/${id}`);
    return data;
  },

  search: async (query: string, page = 1): Promise<MoviesResponse> => {
    const { data } = await httpClient.get("/search/movie", {
      params: { query, page },
    });
    return data;
  },
  getGenres: async (): Promise<{ genres: Genre[] }> => {
  const { data } = await httpClient.get("/genre/movie/list");
  return data;
 },
};