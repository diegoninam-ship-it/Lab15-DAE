import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./cart-store";
import type { MovieDetail } from "@/types/movie";

const mockMovie: MovieDetail = {
  id: 1,
  title: "Interstellar",
  overview: "A space journey",
  poster_path: "/poster.jpg",
  backdrop_path: "/backdrop.jpg",
  release_date: "2014-11-06",
  vote_average: 8.6,
  vote_count: 30000,
  genre_ids: [878],
  popularity: 100,
  runtime: 169,
  status: "Released",
  tagline: "Mankind was born on Earth.",
  budget: 165000000,
  revenue: 701000000,
  genres: [{ id: 878, name: "Sci-Fi" }],
};

describe("useCartStore", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("agrega una película nueva con cantidad 1", () => {
    useCartStore.getState().addItem(mockMovie);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0].movie.id).toBe(1);
    expect(items[0].quantity).toBe(1);
  });

  it("incrementa la cantidad si la película ya existe", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().addItem(mockMovie);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("elimina un ítem del carrito", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().removeItem(1);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("actualiza la cantidad de un ítem", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().updateQuantity(1, 5);

    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it("elimina el ítem si la cantidad baja a 0 o menos", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().updateQuantity(1, 0);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("calcula el total de ítems correctamente", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().updateQuantity(1, 3);

    expect(useCartStore.getState().totalItems()).toBe(3);
  });

  it("calcula el precio total correctamente", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().updateQuantity(1, 2);

    const total = useCartStore.getState().totalPrice();
    expect(total).toBeCloseTo(25.8);
  });

  it("vacía el carrito completo", () => {
    useCartStore.getState().addItem(mockMovie);
    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toHaveLength(0);
  });
});