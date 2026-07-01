import { useMemo, useState, useDeferredValue } from "react";

import PageContainer from "@/components/layout/page-container";
import MoviesList from "@/components/movies/movies-list";
import MoviesPageHeader from "@/components/movies/movies-page-header";
import MoviesSearch from "@/components/movies/movies-search";
import { Skeleton } from "@/components/ui/skeleton";
import { useGenres, useNowPlaying, useSearchMovies } from "@/hooks/use-movies";

const MoviesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const deferredSearch = useDeferredValue(searchTerm);
  const isSearching = deferredSearch.trim().length > 0;

  const { data: genresData } = useGenres();
  const { data: browseData, isLoading: browseLoading } = useNowPlaying();
  const { data: searchData, isLoading: searchLoading } =
    useSearchMovies(deferredSearch.trim());

  const data = isSearching ? searchData : browseData;
  const isLoading = isSearching ? searchLoading : browseLoading;

  const genreMap = useMemo(() => {
    const map = new Map<number, string>();
    genresData?.genres.forEach((g) => map.set(g.id, g.name));
    return map;
  }, [genresData]);

  const genreNames = useMemo(
    () => genresData?.genres.map((g) => g.name).sort() ?? [],
    [genresData]
  );

  const filteredMovies = useMemo(() => {
    const results = data?.results ?? [];
    if (selectedGenre === "all") return results;

    return results.filter((movie) =>
      movie.genre_ids.some((id) => genreMap.get(id) === selectedGenre)
    );
  }, [data, selectedGenre, genreMap]);

  return (
    <PageContainer>
      <MoviesPageHeader />

      <MoviesSearch
        genres={genreNames}
        resultsCount={filteredMovies.length}
        searchTerm={searchTerm}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        onSearchTermChange={setSearchTerm}
      />

      {isLoading ? (
        <div className="grid gap-6 pb-12 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <MoviesList movies={filteredMovies} />
      )}
    </PageContainer>
  );
};

export default MoviesPage;