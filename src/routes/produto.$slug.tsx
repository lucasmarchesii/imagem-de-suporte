import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ChevronRight, Minus, Plus, RefreshCcw, ShieldCheck, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ProductBadges, ProductCard } from "@/components/store/product-card";
import { ShippingCalculator } from "@/components/store/shipping-calculator";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { categoryName, collectionName } from "@/data/catalog";
import { installmentsFor, pixPriceOf } from "@/lib/cart-math";
import { productQuery, productsQuery } from "@/lib/catalog";
import { formatBRL } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/produto/$slug")({
  loader: async ({ context, params }) => {
    const [product] = await Promise.all([
      context.queryClient.ensureQueryData(productQuery(params.slug)),
      context.queryClient.ensureQueryData(productsQuery),
    ]);
    return { name: product.name, summary: product.summary };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Sekai Paper` : "Produto — Sekai Paper";
    const description = loaderData?.summary ?? "Material escolar com estampas inspiradas em animes.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ProductPage,
  pendingComponent: () => (
    <div className="container-store grid gap-10 py-12 lg:grid-cols-2" aria-busy="true">
      <div className="aspect-square animate-pulse rounded-2xl bg-secondary" />
      <div className="space-y-4">
        <div className="h-4 w-1/3 animate-pulse rounded bg-secondary" />
        <div className="h-10 w-4/5 animate-pulse rounded bg-secondary" />
        <div className="h-8 w-1/3 animate-pulse rounded bg-secondary" />
        <div className="h-32 animate-pulse rounded bg-secondary" />
      </div>
    </div>
  ),
  errorComponent: ({ reset }: ErrorComponentProps) => (
    <div className="container-store py-24 text-center">
      <p className="text-lg font-bold text-ink">Não foi possível carregar este produto.</p>
      <Button variant="manga" className="mt-6" onClick={reset}>
        Tentar novamente
      </Button>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-store py-24 text-center">
      <p className="font-display text-3xl uppercase text-ink">Produto não encontrado</p>
      <p className="mt-2 text-muted-foreground">Este item pode ter saído do catálogo.</p>
      <Button variant="manga" className="mt-6" asChild>
        <Link to="/produtos">Ver todos os produtos</Link>
      </Button>
    </div>
  ),
});

const views = [
  { id: "frente", label: "Produto inteiro", imageClass: "" },
  { id: "estampa", label: "Detalhe da estampa", imageClass: "scale-[1.9]" },
  { id: "acabamento", label: "Detalhe do acabamento", imageClass: "scale-[1.6] origin-bottom" },
] as const;

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { data: all } = useSuspenseQuery(productsQuery);
  const { addItem } = useCart();
  const [viewId, setViewId] = useState<(typeof views)[number]["id"]>("frente");
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState<string | null>(product.variant?.options[0] ?? null);

  const view = views.find((item) => item.id === viewId) ?? views[0];
  const parcel = installmentsFor(product.price);
  const related = all
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.collection === product.collection) + Number(b.category === product.category) -
        (Number(a.collection === product.collection) + Number(a.category === product.category)),
    )
    .slice(0, 4);

  return (
    <div className="container-store py-8 sm:py-12">
      <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary">Início</Link>
        <ChevronRight className="size-3.5" />
        <Link to="/produtos" className="hover:text-primary">Produtos</Link>
        <ChevronRight className="size-3.5" />
        <Link to="/produtos" search={{ categoria: product.category }} className="hover:text-primary">
          {categoryName(product.category)}
        </Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Galeria */}
        <div>
          <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-secondary shadow-manga">
            <ProductBadges product={product} />
            <img
              src={product.image}
              alt={`${product.name} — ${view.label.toLowerCase()}`}
              width={1000}
              height={1000}
              fetchPriority="high"
              className={cn("aspect-square w-full object-cover transition-transform duration-500", view.imageClass)}
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {views.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewId(item.id)}
                aria-label={item.label}
                aria-pressed={viewId === item.id}
                className={cn(
                  "cursor-pointer overflow-hidden rounded-xl border-2 bg-secondary transition-all",
                  viewId === item.id ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-ink",
                )}
              >
                <img
                  src={product.image}
                  alt=""
                  width={300}
                  height={300}
                  loading="lazy"
                  className={cn("aspect-square w-full object-cover", item.imageClass)}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Informações */}
        <div>
          <Link
            to="/produtos"
            search={{ anime: product.collection }}
            className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary hover:underline"
          >
            Inspirado em {collectionName(product.collection)}
          </Link>
          <h1 className="mt-2 font-display text-3xl uppercase text-ink sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{product.summary}</p>

          <div className="mt-6 rounded-xl border-2 border-ink bg-card p-5">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-4xl text-ink">{formatBRL(product.price)}</span>
              {product.compareAt ? (
                <span className="text-lg text-muted-foreground line-through">{formatBRL(product.compareAt)}</span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-ink">
              {parcel.count > 1 ? (
                <>
                  em até <strong>{parcel.count}x de {formatBRL(parcel.value)}</strong> sem juros no cartão
                </>
              ) : (
                "à vista no cartão"
              )}
            </p>
            <p className="text-sm text-ink">
              ou <strong className="text-primary">{formatBRL(pixPriceOf(product.price))}</strong> no Pix (5% de desconto)
            </p>
          </div>

          {product.variant ? (
            <fieldset className="mt-6">
              <legend className="text-sm font-extrabold uppercase tracking-wider text-ink">
                {product.variant.label}: <span className="font-semibold normal-case text-muted-foreground">{variant}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variant.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={variant === option}
                    onClick={() => setVariant(option)}
                    className={cn(
                      "cursor-pointer rounded-lg border-2 px-4 py-2 text-sm font-bold transition-colors",
                      variant === option
                        ? "border-ink bg-primary text-primary-foreground"
                        : "border-border bg-card text-ink hover:border-ink",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex h-12 items-center rounded-lg border-2 border-ink bg-card">
              <button
                type="button"
                aria-label="Diminuir quantidade"
                disabled={qty <= 1}
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                className="flex h-full w-11 cursor-pointer items-center justify-center text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-extrabold text-ink" aria-live="polite" aria-label={`Quantidade: ${qty}`}>
                {qty}
              </span>
              <button
                type="button"
                aria-label="Aumentar quantidade"
                disabled={qty >= 20}
                onClick={() => setQty((value) => Math.min(20, value + 1))}
                className="flex h-full w-11 cursor-pointer items-center justify-center text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <Button
              variant="manga"
              size="xl"
              className="flex-1"
              onClick={() => {
                addItem(product.id, variant, qty);
                toast.success("Adicionado ao carrinho", {
                  description: `${qty}x ${product.name}`,
                });
              }}
            >
              <ShoppingBag />
              Adicionar ao carrinho
            </Button>
          </div>

          <div className="mt-6 rounded-xl border-2 border-border bg-card p-5">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink">Entrega</h2>
            <div className="mt-3">
              <ShippingCalculator amount={product.price * qty} />
            </div>
            <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <RefreshCcw className="size-4 text-primary" /> Troca ou devolução em até 7 dias após o recebimento
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" /> Postagem em até 2 dias úteis após a confirmação
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl uppercase text-ink">Descrição</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{product.description}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2 text-sm text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {detail}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              Estampa original da Sekai Paper inspirada no universo de {collectionName(product.collection)}. Não é
              um produto oficial nem licenciado.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-16 border-t-2 border-ink pt-12">
        <h2 className="font-display text-2xl uppercase text-ink sm:text-3xl">Combina com este produto</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
