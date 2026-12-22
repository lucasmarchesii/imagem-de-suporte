import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ChevronRight, ExternalLink, RefreshCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { ProductBadges, ProductCard } from "@/components/store/product-card";
import { Button } from "@/components/ui/button";
import { categoryName, collectionName } from "@/data/catalog";
import { productQuery, productsQuery } from "@/lib/catalog";
import { formatBRL } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/produto/$slug")({
  loader: async ({ context, params }) => {
    const [product] = await Promise.all([
      context.queryClient.ensureQueryData(productQuery(params.slug)),
      context.queryClient.ensureQueryData(productsQuery),
    ]);
    return { name: product.name, summary: product.summary, image: product.image };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Sekai Paper` : "Produto — Sekai Paper";
    const description =
      loaderData?.summary ?? "Material escolar com estampas inspiradas em animes.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [{ property: "og:image", content: loaderData.image }] : []),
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
  const [viewId, setViewId] = useState<(typeof views)[number]["id"]>("frente");

  const view = views.find((item) => item.id === viewId) ?? views[0];
  const related = all
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.collection === product.collection) +
        Number(b.category === product.category) -
        (Number(a.collection === product.collection) + Number(a.category === product.category)),
    )
    .slice(0, 4);

  return (
    <div className="container-store py-3 sm:py-12">
      <nav
        aria-label="Navegação estrutural"
        className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
      >
        <Link to="/" className="hover:text-primary">
          Início
        </Link>
        <ChevronRight className="size-3.5" />
        <Link to="/produtos" className="hover:text-primary">
          Produtos
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to="/produtos"
          search={{ categoria: product.category }}
          className="hover:text-primary"
        >
          {categoryName(product.category)}
        </Link>
      </nav>

      <div className="grid gap-4 lg:mt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Galeria — no celular a foto fica mais baixa para o preço e o botão caberem na primeira tela */}
        <div className="contents lg:block">
          <div className="relative order-1 overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-manga-sm sm:bg-secondary sm:shadow-manga">
            <ProductBadges product={product} />
            <img
              src={product.image}
              alt={product.imageAlt}
              width={1000}
              height={1000}
              fetchPriority="high"
              className={cn(
                "aspect-[16/9] w-full object-contain transition-transform duration-500 sm:aspect-square sm:object-cover",
                view.imageClass,
              )}
            />
          </div>
          <div className="order-5 grid grid-cols-3 gap-3 lg:mt-4">
            {views.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewId(item.id)}
                aria-label={item.label}
                aria-pressed={viewId === item.id}
                className={cn(
                  "cursor-pointer overflow-hidden rounded-xl border-2 bg-secondary transition-all",
                  viewId === item.id
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border hover:border-ink",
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
        <div className="contents lg:block">
          <div className="order-2">
            <Link
              to="/produtos"
              search={{ anime: product.collection }}
              className="inline-flex min-h-11 items-center text-xs font-extrabold uppercase tracking-[0.2em] text-primary hover:underline"
            >
              {collectionName(product.collection)}
            </Link>
            <h1 className="font-display text-xl uppercase text-ink sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>
          </div>
          <p className="order-6 text-base text-muted-foreground sm:text-lg lg:mt-3">
            {product.summary}
          </p>

          <div className="order-3 rounded-xl border-2 border-ink bg-card px-4 py-3 sm:p-5 lg:mt-6">
            {product.oldPrice ? (
              <span className="mr-3 align-middle text-lg font-semibold text-muted-foreground line-through">
                {formatBRL(product.oldPrice)}
              </span>
            ) : null}
            <span className="font-display text-3xl text-ink sm:text-4xl">{formatBRL(product.price)}</span>
            <p className="mt-1 text-sm text-muted-foreground sm:mt-2">
              preço consultado em {product.priceCheckedAt ?? "21/12/2026"} · confira o valor final ao finalizar
            </p>
          </div>

          <Button
            variant="flame"
            size="xl"
            className="order-4 h-16 w-full text-lg sm:text-xl lg:mt-6 [&_svg]:size-5"
            asChild
          >
            <a href={product.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer">
              <ExternalLink />
              Comprar agora
            </a>
          </Button>

          <div className="order-7 rounded-xl border-2 border-border bg-card p-5 lg:mt-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink">
              Compra protegida
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 shrink-0 text-primary" /> Pagamento seguro
              </li>
              <li className="flex items-center gap-2">
                <RefreshCcw className="size-4 shrink-0 text-primary" /> Troca e garantia conforme o
                anúncio
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-primary" /> Confira preço final, medidas e
                avaliações antes de finalizar
              </li>
            </ul>
          </div>

          <div className="order-8 mt-4 lg:mt-8">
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
              Foto do produto anunciado, com ajuste leve de imagem; itens ilustrativos podem variar. Não é um produto oficial nem licenciado da franquia citada;
              confira cor, medidas e todos os detalhes antes de finalizar.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-12 border-t-2 border-ink pt-10 sm:mt-16 sm:pt-12">
        <h2 className="font-display text-2xl uppercase text-ink sm:text-3xl">
          Combina com este produto
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
