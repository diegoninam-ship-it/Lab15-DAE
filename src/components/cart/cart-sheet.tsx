import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";

import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { getPosterUrl } from "@/lib/image-utils";
import { TICKET_PRICE, useCartStore } from "@/store/cart-store";

export function CartSheet() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
    useCartStore();

  const count = totalItems();
  const total = totalPrice();

  const navigate = useNavigate();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
            <Badge className="absolute -right-1 -top-1 h-4 min-w-4 rounded-full px-1 text-[10px]">
              {count}
            </Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Tu carrito</span>
            {items.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="mr-1 h-3.5 w-3.5" />
                Vaciar
              </Button>
            )}
          </SheetTitle>
        </SheetHeader>

        <Separator />

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
            <ShoppingCart className="h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm font-medium">Tu carrito está vacío</p>
            <p className="text-xs text-muted-foreground">
              Agrega tickets desde el detalle de una película.
            </p>
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto py-2">
            {items.map(({ movie, quantity }) => (
              <div key={movie.id} className="flex gap-3">
                <img
                  src={getPosterUrl(movie.poster_path, "w154")}
                  alt={movie.title}
                  className="h-20 w-14 shrink-0 rounded-md border object-cover"
                />

                <div className="flex-1 min-w-0">
                  <p className="line-clamp-1 text-sm font-medium">
                    {movie.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    S/ {TICKET_PRICE.toFixed(2)} c/u
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => updateQuantity(movie.id, quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-4 text-center text-sm">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => updateQuantity(movie.id, quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(movie.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-semibold">
                    S/ {(quantity * TICKET_PRICE).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <>
            <Separator />
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {count} ticket{count !== 1 ? "s" : ""}
                </span>
                <span className="text-lg font-bold">
                  S/ {total.toFixed(2)}
                </span>
              </div>
              <Button
                className="w-full"
                size="lg"
                onClick={() => navigate("/checkout")}
                >
                Proceder al pago
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}