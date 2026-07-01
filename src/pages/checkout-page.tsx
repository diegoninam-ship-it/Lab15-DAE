import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { getPosterUrl } from "@/lib/image-utils";
import { TICKET_PRICE, useCartStore } from "@/store/cart-store";

interface FormErrors {
  cardName?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
}

const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();

const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, clearCart } = useCartStore();

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const count = totalItems();
  const subtotal = totalPrice();
  const serviceFee = 0;
  const total = subtotal + serviceFee;

  if (items.length === 0 && !isSuccess) {
    return <Navigate to="/movies" replace />;
  }

  const validate = (): boolean => {
    const next: FormErrors = {};

    if (cardName.trim().length < 3) {
      next.cardName = "Ingresa el nombre tal como aparece en la tarjeta.";
    }

    const rawNumber = cardNumber.replace(/\s/g, "");
    if (rawNumber.length !== 16) {
      next.cardNumber = "El número de tarjeta debe tener 16 dígitos.";
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      next.expiry = "Formato inválido. Usa MM/AA.";
    } else {
      const [month, year] = expiry.split("/").map(Number);
      if (month < 1 || month > 12) {
        next.expiry = "Mes inválido.";
      }
      const currentYear = new Date().getFullYear() % 100;
      if (year < currentYear) {
        next.expiry = "La tarjeta está vencida.";
      }
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      next.cvv = "CVV inválido.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsProcessing(true);

    // Simulación de procesamiento de pago
    await new Promise((resolve) => setTimeout(resolve, 1800));

    setIsProcessing(false);
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <span className="text-3xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold">¡Pago confirmado!</h1>
          <p className="max-w-[45ch] text-muted-foreground">
            Tus tickets fueron reservados con éxito. Te enviamos la confirmación
            a tu correo registrado.
          </p>
          <div className="mt-4 flex gap-3">
            <Button onClick={() => navigate("/movies")}>
              Seguir explorando
            </Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Ir al inicio
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="py-10">
        <Badge variant="secondary" className="mb-4">
          Pago simulado
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="mt-2 text-muted-foreground">
          Ningún dato real es procesado. Esta es una simulación con fines
          académicos.
        </p>
      </div>

      <Separator className="mb-10" />

      <div className="grid gap-10 pb-16 md:grid-cols-[1fr_360px]">

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="cardName" className="text-sm font-medium">
              Nombre en la tarjeta
            </label>
            <Input
              id="cardName"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              placeholder="Juan Pérez"
              className="mt-2"
            />
            {errors.cardName && (
              <p className="mt-1 text-xs text-destructive">
                {errors.cardName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cardNumber" className="text-sm font-medium">
              Número de tarjeta
            </label>
            <Input
              id="cardNumber"
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              placeholder="4242 4242 4242 4242"
              inputMode="numeric"
              className="mt-2"
            />
            {errors.cardNumber && (
              <p className="mt-1 text-xs text-destructive">
                {errors.cardNumber}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="expiry" className="text-sm font-medium">
                Vencimiento
              </label>
              <Input
                id="expiry"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                placeholder="MM/AA"
                inputMode="numeric"
                className="mt-2"
              />
              {errors.expiry && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.expiry}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cvv" className="text-sm font-medium">
                CVV
              </label>
              <Input
                id="cvv"
                value={cvv}
                onChange={(e) =>
                  setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                placeholder="123"
                inputMode="numeric"
                className="mt-2"
              />
              {errors.cvv && (
                <p className="mt-1 text-xs text-destructive">{errors.cvv}</p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isProcessing}
            className="w-full"
          >
            {isProcessing
              ? "Procesando pago..."
              : `Pagar S/ ${total.toFixed(2)}`}
          </Button>
        </form>

        {/* Resumen del pedido */}
        <aside className="h-fit rounded-lg border p-5">
          <h2 className="mb-4 font-semibold">Resumen del pedido</h2>

          <div className="space-y-4">
            {items.map(({ movie, quantity }) => (
              <div key={movie.id} className="flex gap-3">
                <img
                  src={getPosterUrl(movie.poster_path, "w92")}
                  alt={movie.title}
                  className="h-16 w-11 shrink-0 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-medium">
                    {movie.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {quantity} x S/ {TICKET_PRICE.toFixed(2)}
                  </p>
                </div>
                <span className="text-sm font-medium">
                  S/ {(quantity * TICKET_PRICE).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal ({count} tickets)</span>
              <span>S/ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Cargo por servicio</span>
              <span>S/ {serviceFee.toFixed(2)}</span>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span>S/ {total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
};

export default CheckoutPage;