import { useQuery } from "@tanstack/react-query";
import { movieService } from "@/services/movie-service";

export const useTrending = () =>
  useQuery({
    queryKey: ["movies", "trending"],
    queryFn: movieService.getTrending,
  });

export const useNowPlaying = (page = 1) =>
  useQuery({
    queryKey: ["movies", "now_playing", page],
    queryFn: () => movieService.getNowPlaying(page),
  });

export const usePopular = (page = 1) =>
  useQuery({
    queryKey: ["movies", "popular", page],
    queryFn: () => movieService.getPopular(page),
  });

export const useMovieDetail = (id: number) =>
  useQuery({
    queryKey: ["movies", "detail", id],
    queryFn: () => movieService.getDetail(id),
    enabled: !!id,
  });

export const useSearchMovies = (query: string, page = 1) =>
  useQuery({
    queryKey: ["movies", "search", query, page],
    queryFn: () => movieService.search(query, page),
    enabled: query.trim().length > 0,
  });

export const useGenres = () =>
  useQuery({
    queryKey: ["genres"],
    queryFn: movieService.getGenres,
    staleTime: Infinity,
  });