import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { SearchX, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";

import { PageHero } from "@/components/store/page-shell";
import { ProductCard, ProductGridSkeleton } from "@/components/store/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { categories, collections, type Product } from "@/data/catalog";
import { productsQuery } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type CatalogSearch = {
  q?: string;
  categoria?: string;
  anime?: string;
  preco?: string;
  ordenar?: string;
  maisVendidos?: boolean;
};

const priceRanges = [
  { id: "ate-50", label: "Até R$ 50", min: 0, max: 5000 },
  { id: "50-100", label: "R$ 50 a R$ 100", min: 5000, max: 10000 },
  { id: "100-200", label: "R$ 100 a R$ 200", min: 10000, max: 20000 },
];

const categoryFilters = categories.map((category) => ({
  id: category.id as string,
  label: category.short,
}));

const sortOptions = [
  { id: "destaques", label: "Destaques" },
  { id: "menor-preco", label: "Menor preço" },
  { id: "maior-preco", label: "Maior preço" },
  { id: "novidades", label: "Novidades" },
];

export const Route = createFileRoute("/produtos")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch => {
    const out: CatalogSearch = {};
    const text = (key: string) => {
      const value = search[key];
      return typeof value === "string" && value.trim() ? value.trim() : undefined;
    };
    const q = text("q");
    const categoria = text("categoria");
    const anime = text("anime");
    const preco = text("preco");
    const ordenar = text("ordenar");
    if (q) out.q = q;
    if (categoria) out.categoria = categoria;
    if (anime) out.anime = anime;
    if (preco) out.preco = preco;
    if (ordenar) out.ordenar = ordenar;
    if (search["maisVendidos"] === true || search["maisVendidos"] === "true")
      out.maisVendidos = true;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Todos os produtos — Sekai Paper" },
      {
        name: "description",
        content:
          "Vitrine de volta às aulas anime: filtre por categoria, anime e faixa de preço. Compra na loja parceira, links de afiliado (#publi).",
      },
      { property: "og:title", content: "Todos os produtos — Sekai Paper" },
      {
        property: "og:description",
        content: "Mochilas, estojos, adesivos e vestuário anime selecionados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: CatalogPage,
  pendingComponent: () => (
    <div className="container-store py-16">
      <ProductGridSkeleton />
    </div>
  ),
  errorComponent: ({ reset }: ErrorComponentProps) => (
    <div className="container-store py-24 text-center">
      <p className="text-lg font-bold text-ink">Não foi possível carregar os produtos.</p>
      <Button variant="manga" className="mt-6" onClick={reset}>
        Tentar novamente
      </Button>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-store py-24 text-center">Página não encontrada.</div>
  ),
});

function matchesCategory(product: Product, categoria: string | undefined) {
  if (!categoria) return true;
  return product.category === categoria;
}

function CatalogPage() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [term, setTerm] = useState(search.q ?? "");

  useEffect(() => {
    setTerm(search.q ?? "");
  }, [search.q]);

  function setParam(key: keyof CatalogSearch, value: string | boolean | undefined) {
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const next: Record<string, unknown> = { ...prev };
        delete next[key];
        if (value) next[key] = value;
        return next as CatalogSearch;
      },
    });
  }

  const range = priceRanges.find((item) => item.id === search.preco);
  const query = (search.q ?? "").toLowerCase();

  const filtered = products
    .filter((product) => matchesCategory(product, search.categoria))
    .filter((product) => !search.anime || product.collection === search.anime)
    .filter((product) => !range || (product.price >= range.min && product.price < range.max))
    .filter((product) => !search.maisVendidos || product.bestSeller)
    .filter((product) => {
      if (!query) return true;
      const collection = collections.find((item) => item.id === product.collection);
      const haystack = `${product.name} ${product.summary} ${product.category} ${collection?.name ?? ""} ${collection?.theme ?? ""}`;
      return haystack.toLowerCase().includes(query);
    });

  const sorted = [...filtered].sort((a, b) => {
    switch (search.ordenar) {
      case "menor-preco":
        return a.price - b.price;
      case "maior-preco":
        return b.price - a.price;
      case "novidades":
        return b.createdAt.localeCompare(a.createdAt);
      default:
        return (
          Number(b.bestSeller) - Number(a.bestSeller) || Number(b.featured) - Number(a.featured)
        );
    }
  });

  const activeCount = [
    search.categoria,
    search.anime,
    search.preco,
    search.maisVendidos,
    search.q,
  ].filter(Boolean).length;
  const clearAll = () => void navigate({ to: ".", search: {}, replace: true, resetScroll: false });

  const filters = (
    <div className="space-y-7">
      <FilterGroup title="Categoria">
        {categoryFilters.map((item) => (
          <FilterChip
            key={item.id}
            active={search.categoria === item.id}
            onClick={() =>
              setParam("categoria", search.categoria === item.id ? undefined : item.id)
            }
          >
            {item.label}
          </FilterChip>
        ))}
      </FilterGroup>
      <FilterGroup title="Anime">
        {collections.map((item) => (
          <FilterChip
            key={item.id}
            active={search.anime === item.id}
            onClick={() => setParam("anime", search.anime === item.id ? undefined : item.id)}
          >
            {item.name}
          </FilterChip>
        ))}
      </FilterGroup>
      <FilterGroup title="Faixa de preço">
        {priceRanges.map((item) => (
          <FilterChip
            key={item.id}
            active={search.preco === item.id}
            onClick={() => setParam("preco", search.preco === item.id ? undefined : item.id)}
          >
            {item.label}
          </FilterChip>
        ))}
      </FilterGroup>
      <div className="flex items-center justify-between gap-3 rounded-lg border-2 border-ink bg-card p-3">
        <Label htmlFor="mais-vendidos" className="font-bold text-ink">
          Só os favoritos
        </Label>
        <Switch
          id="mais-vendidos"
          checked={search.maisVendidos === true}
          onCheckedChange={(checked) => setParam("maisVendidos", checked ? true : undefined)}
        />
      </div>
      {activeCount > 0 ? (
        <Button
          variant="outline"
          className="w-full border-2 border-ink font-bold"
          onClick={clearAll}
        >
          <X />
          Limpar filtros
        </Button>
      ) : null}
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow="Catálogo"
        kana="商品"
        title="Todos os produtos"
        description="Filtre por categoria, anime ou faixa de preço. A compra é feita na loja parceira (#publi)."
      />
      <div className="container-store grid gap-8 py-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="sticky top-32">{filters}</div>
        </aside>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <form
              className="flex-1"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                setParam("q", term.trim() || undefined);
              }}
            >
              <Label htmlFor="catalog-search" className="sr-only">
                Pesquisar no catálogo
              </Label>
              <Input
                id="catalog-search"
                type="search"
                placeholder="Pesquisar no catálogo..."
                value={term}
                onChange={(event) => {
                  setTerm(event.target.value);
                  setParam("q", event.target.value.trim() || undefined);
                }}
                className="h-11 border-2 border-ink bg-card"
              />
            </form>
            <div className="flex gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-11 flex-1 border-2 border-ink font-bold lg:hidden"
                  >
                    <SlidersHorizontal />
                    Filtros{activeCount > 0 ? ` (${activeCount})` : ""}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 overflow-y-auto border-l-2 border-ink">
                  <SheetHeader>
                    <SheetTitle className="font-display uppercase">Filtros</SheetTitle>
                  </SheetHeader>
                  <div className="px-4 pb-8">{filters}</div>
                </SheetContent>
              </Sheet>
              <Select
                value={search.ordenar ?? "destaques"}
                onValueChange={(value) =>
                  setParam("ordenar", value === "destaques" ? undefined : value)
                }
              >
                <SelectTrigger
                  className="h-11! w-44 flex-1 border-2 border-ink bg-card font-bold sm:flex-none"
                  aria-label="Ordenar por"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.id} value={option.id}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <p
            className="mt-4 text-sm font-semibold text-muted-foreground"
            aria-live="polite"
            data-testid="result-count"
          >
            {sorted.length} {sorted.length === 1 ? "produto encontrado" : "produtos encontrados"}
          </p>

          {sorted.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {sorted.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border-2 border-dashed border-border bg-card p-12 text-center">
              <SearchX className="mx-auto size-10 text-primary" />
              <p className="mt-4 text-lg font-extrabold text-ink">Nenhum produto por aqui</p>
              <p className="mt-1 text-muted-foreground">
                Tente outra busca ou remova alguns filtros.
              </p>
              <Button variant="manga" className="mt-6" onClick={clearAll}>
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-ink">
        {title}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-full border-2 px-3 py-1.5 text-sm font-bold transition-colors",
        active
          ? "border-ink bg-primary text-primary-foreground"
          : "border-border bg-card text-ink hover:border-ink",
      )}
    >
      {children}
    </button>
  );
}
