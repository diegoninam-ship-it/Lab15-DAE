import { useParams, Link } from "react-router-dom";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";

import PageContainer from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useMovieDetail } from "@/hooks/use-movies";
import { getBackdropUrl, getPosterUrl } from "@/lib/image-utils";

export function MovieDetailPage() {
  const { movieId } = useParams<{ movieId: string }>();
  const { data: movie, isLoading, isError } = useMovieDetail(Number(movieId));
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!movie) return;
    addItem(movie);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (isError) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <h2 className="text-xl font-semibold">
            No pudimos cargar esta película
          </h2>
          <Link
            to="/movies"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Volver al catálogo
          </Link>
        </div>
      </PageContainer>
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div className="relative h-[45dvh] w-full overflow-hidden">
        {isLoading ? (
          <Skeleton className="h-full w-full rounded-none" />
        ) : (
          <>
            <img
              src={getBackdropUrl(movie?.backdrop_path ?? null)}
              alt={movie?.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          </>
        )}
      </div>

      <PageContainer>
        <div className="grid gap-8 pb-16 md:grid-cols-[280px_1fr] md:-mt-24 relative">

          {/* Poster */}
          <div className="hidden md:block">
            {isLoading ? (
              <Skeleton className="aspect-[2/3] w-full rounded-xl" />
            ) : (
              <img
                src={getPosterUrl(movie?.poster_path ?? null)}
                alt={movie?.title}
                className="aspect-[2/3] w-full rounded-xl border object-cover shadow-lg"
              />
            )}
          </div>

          {/* Info */}
          <div className="pt-4 md:pt-8">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-24 w-full" />
              </div>
            ) : (
              <>
                {movie?.tagline && (
                  <p className="mb-2 text-sm italic text-muted-foreground">
                    "{movie.tagline}"
                  </p>
                )}

                <h1 className="text-4xl font-bold tracking-tight">
                  {movie?.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>⭐ {movie?.vote_average.toFixed(1)} / 10</span>
                  <Separator orientation="vertical" className="h-4" />
                  <span>
                    {movie?.runtime ? `${movie.runtime} min` : "N/A"}
                  </span>
                  <Separator orientation="vertical" className="h-4" />
                  <span>{movie?.release_date?.slice(0, 4) ?? "—"}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {movie?.genres.map((genre) => (
                    <Badge key={genre.id} variant="secondary">
                      {genre.name}
                    </Badge>
                  ))}
                </div>

                <Separator className="my-6" />

                <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground">
                  {movie?.overview || "Sin descripción disponible."}
                </p>

                <Button onClick={handleAddToCart} className="mt-6" size="lg">
                  {added ? "Agregado ✓" : "Comprar ticket"}
                </Button>
              </>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  );
}