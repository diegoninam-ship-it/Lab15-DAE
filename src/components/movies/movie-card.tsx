import { Link } from "react-router-dom";
import type { Movie } from "@/types/movie";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPosterUrl } from "@/lib/image-utils";

interface Props {
  movie: Movie;
}

const MovieCard = ({ movie }: Props) => {
  return (
    <article>
      <Card className="overflow-hidden">
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          className="aspect-[2/3] w-full object-cover"
        />
        <CardHeader className="gap-3">
          <Badge variant="secondary" className="w-fit">
            {movie.release_date?.slice(0, 4) ?? "—"}
          </Badge>
          <CardTitle>{movie.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
            {movie.overview || "Sin descripción disponible."}
          </p>
          <Link
            to={`/movies/${movie.id}`}
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Ver detalles
          </Link>
        </CardContent>
      </Card>
    </article>
  );
};

export default MovieCard;