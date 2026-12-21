import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { collectionName, type Product } from "@/data/catalog";
import { installmentsFor } from "@/lib/cart-math";
import { formatBRL } from "@/lib/format";

export function ProductBadges({ product }: { product: Product }) {
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  return (
    <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
      {product.bestSeller ? (
        <span className="rounded-md border-2 border-ink bg-flame px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-flame-foreground">
          Mais vendido
        </span>
      ) : product.featured ? (
        <span className="rounded-md border-2 border-ink bg-electric px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-electric-foreground">
          Destaque
        </span>
      ) : null}
      {off > 0 ? (
        <span className="rounded-md border-2 border-ink bg-card px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-ink">
          -{off}%
        </span>
      ) : null}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const parcel = installmentsFor(product.price);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border-2 border-ink bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-manga">
      <ProductBadges product={product} />
      <Link
        to="/produto/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-square overflow-hidden bg-secondary"
        aria-label={product.name}
      >
        <img
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 border-t-2 border-ink p-4">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-primary">
          Inspirado em {collectionName(product.collection)}
        </p>
        <h3 className="text-base font-bold leading-snug text-ink">
          <Link to="/produto/$slug" params={{ slug: product.slug }} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto pt-2">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-xl font-extrabold text-ink">{formatBRL(product.price)}</span>
            {product.compareAt ? (
              <span className="text-sm text-muted-foreground line-through">
                {formatBRL(product.compareAt)}
              </span>
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">
            {parcel.count > 1
              ? `ou ${parcel.count}x de ${formatBRL(parcel.value)} sem juros`
              : "à vista no cartão ou Pix"}
          </p>
        </div>
        <Button
          variant="manga"
          className="mt-3 w-full"
          onClick={() => {
            addItem(product.id, product.variant?.options[0] ?? null);
            toast.success("Adicionado ao carrinho", { description: product.name });
          }}
        >
          <ShoppingBag />
          Adicionar ao carrinho
        </Button>
      </div>
    </article>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-xl border-2 border-border bg-card">
          <div className="aspect-square animate-pulse bg-secondary" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-1/3 animate-pulse rounded bg-secondary" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-secondary" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-secondary" />
            <div className="h-9 w-full animate-pulse rounded bg-secondary" />
          </div>
        </div>
      ))}
    </div>
  );
}
