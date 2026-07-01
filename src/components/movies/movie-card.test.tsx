import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MovieCard from "./movie-card";
import type { Movie } from "@/types/movie";

const mockMovie: Movie = {
  id: 1,
  title: "Dune",
  overview: "The future of Arrakis.",
  poster_path: "/poster.jpg",
  backdrop_path: "/backdrop.jpg",
  release_date: "2021-10-22",
  vote_average: 8.1,
  vote_count: 12000,
  genre_ids: [878],
  popularity: 90,
};

function renderCard(movie: Movie) {
  return render(
    <MemoryRouter>
      <MovieCard movie={movie} />
    </MemoryRouter>
  );
}

describe("MovieCard", () => {
  it("muestra el título de la película", () => {
    renderCard(mockMovie);
    expect(screen.getByText("Dune")).toBeInTheDocument();
  });

  it("muestra el año de estreno", () => {
    renderCard(mockMovie);
    expect(screen.getByText("2021")).toBeInTheDocument();
  });

  it("muestra la sinopsis", () => {
    renderCard(mockMovie);
    expect(screen.getByText(/future of arrakis/i)).toBeInTheDocument();
  });

  it("el enlace de detalle apunta a la ruta correcta", () => {
    renderCard(mockMovie);
    const link = screen.getByRole("link", { name: /ver detalles/i });
    expect(link).toHaveAttribute("href", "/movies/1");
  });

  it("muestra fallback cuando no hay overview", () => {
    renderCard({ ...mockMovie, overview: "" });
    expect(
      screen.getByText(/sin descripción disponible/i)
    ).toBeInTheDocument();
  });
});