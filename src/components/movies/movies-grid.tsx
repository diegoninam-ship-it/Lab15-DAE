import { useTrending } from "@/hooks/use-movies";
import { Skeleton } from "@/components/ui/skeleton";
import MovieCard from "./movie-card";

const MoviesGrid = () => {
  const { data, isLoading, isError } = useTrending();

  return (
    <section className="py-4">
      <header className="mb-8">
        <h2 className="text-3xl font-bold">Featured Movies</h2>
        <p className="mt-2 text-muted-foreground">
          Most popular releases right now.
        </p>
      </header>

      {isError && (
        <p className="text-destructive text-sm">
          Error al cargar películas. Verifica tu API key.
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[2/3] w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))
          : data?.results.slice(0, 6).map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
      </div>
    </section>
  );
};

export default MoviesGrid;