import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MovieDetail } from "@/types/movie";

export interface CartItem {
  movie: MovieDetail;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (movie: MovieDetail) => void;
  removeItem: (movieId: number) => void;
  updateQuantity: (movieId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const TICKET_PRICE = 12.9;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (movie) => {
        const existing = get().items.find((i) => i.movie.id === movie.id);

        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.movie.id === movie.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { movie, quantity: 1 }],
          }));
        }
      },

      removeItem: (movieId) =>
        set((state) => ({
          items: state.items.filter((i) => i.movie.id !== movieId),
        })),

      updateQuantity: (movieId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(movieId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.movie.id === movieId ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      totalItems: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.quantity * TICKET_PRICE, 0),
    }),
    { name: "cinespoilers-cart" }
  )
);