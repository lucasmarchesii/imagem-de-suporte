import { Truck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/cart";
import { FREE_SHIPPING_THRESHOLD, shippingFor } from "@/lib/cart-math";
import { formatBRL, formatCep } from "@/lib/format";

/** Calcula o frete para um valor (o do carrinho ou o de um produto) e guarda o CEP no carrinho. */
export function ShippingCalculator({ amount }: { amount: number }) {
  const { cep, setCep, ready } = useCart();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ready && cep) setValue(formatCep(cep));
  }, [ready, cep]);

  const result = cep ? shippingFor(cep, amount) : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const check = shippingFor(value, amount);
    if (!check.ok) {
      setError(check.reason);
      return;
    }
    setError(null);
    setCep(value.replace(/\D/g, ""));
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} noValidate className="flex gap-2">
        <label htmlFor="cep-frete" className="sr-only">
          CEP para calcular o frete
        </label>
        <Input
          id="cep-frete"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="00000-000"
          value={value}
          onChange={(event) => setValue(formatCep(event.target.value))}
          aria-invalid={error ? true : undefined}
          className="h-10 bg-card"
        />
        <Button type="submit" variant="outline" className="h-10 shrink-0 border-2 border-ink font-bold">
          Calcular frete
        </Button>
      </form>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {error}
        </p>
      ) : result?.ok ? (
        <p className="flex items-start gap-2 text-sm text-ink" data-testid="shipping-result">
          <Truck className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            <strong>{result.free ? "Frete grátis" : formatBRL(result.price)}</strong> para {result.region} ·
            chega em até {result.days} dias úteis
          </span>
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Frete grátis em compras a partir de {formatBRL(FREE_SHIPPING_THRESHOLD)}.
        </p>
      )}
    </div>
  );
}
