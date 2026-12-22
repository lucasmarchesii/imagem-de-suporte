import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Headset,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Zap,
} from "lucide-react";

import { ProductCard, ProductGridSkeleton } from "@/components/store/product-card";
import { SectionHeading } from "@/components/store/section-heading";
import { Button } from "@/components/ui/button";
import { categories, collections } from "@/data/catalog";
import { productsQuery } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sekai Paper — Volta às aulas no modo anime" },
      {
        name: "description",
        content:
          "Mochilas, cadernos, lancheiras, estojos e acessórios anime selecionados à mão para a volta às aulas.",
      },
      { property: "og:title", content: "Sekai Paper — Volta às aulas no modo anime" },
      {
        property: "og:description",
        content:
          "Curadoria de volta às aulas no modo anime: mochilas, cadernos, lancheiras e acessórios selecionados à mão.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Index,
  pendingComponent: () => (
    <div className="container-store py-16">
      <ProductGridSkeleton count={4} />
    </div>
  ),
  errorComponent: () => (
    <div className="container-store py-24 text-center">
      <p className="text-lg font-bold text-ink">Não foi possível carregar a vitrine.</p>
      <p className="mt-2 text-muted-foreground">Atualize a página para tentar de novo.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-store py-24 text-center">Página não encontrada.</div>
  ),
});

const benefits = [
  {
    icon: ShieldCheck,
    title: "Compra protegida",
    text: "Pagamento seguro e entrega pela loja do anúncio.",
  },
  {
    icon: CreditCard,
    title: "Preço conferido",
    text: "Valor final confirmado ao finalizar a compra.",
  },
  {
    icon: BadgeCheck,
    title: "Selecionado à mão",
    text: "Curadoria anime para a volta às aulas.",
  },
  {
    icon: Headset,
    title: "Contato direto",
    text: "Dúvida sobre um produto? Chama no e-mail ou WhatsApp.",
  },
  {
    icon: Truck,
    title: "Receba em casa",
    text: "Prazo, troca e garantia conforme o anúncio.",
  },
];

const marquee = [
  "Achados anime",
  "新学期",
  "Produtos selecionados",
  "文房具",
  "Curadoria anime",
  "アニメ",
  "Selecionado à mão",
  "学校",
];

function Index() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const showcase = products;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b-2 border-ink bg-ink text-ink-foreground">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_70%_25%] from-primary via-primary/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="speedlines pointer-events-none absolute -inset-x-1/4 -inset-y-10 -z-10 text-ink-foreground/10"
          aria-hidden="true"
        />
        <div
          className="halftone-fade pointer-events-none absolute inset-0 -z-10 text-electric/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-2 top-6 -z-10 font-display text-6xl leading-none text-ink-foreground/10 [writing-mode:vertical-rl] sm:text-7xl xl:left-2 xl:right-auto xl:top-10"
          aria-hidden="true"
        >
          文房具
        </span>
        <div className="container-store relative grid items-center gap-12 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="inline-flex -rotate-2 items-center gap-2 rounded-md border-2 border-ink-foreground bg-flame px-3 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-flame-foreground sm:text-xs sm:tracking-[0.18em]">
              <Zap className="size-3.5 shrink-0 fill-flame-foreground" />
              Nova seleção volta às aulas
            </p>
            <h1 className="text-pop mt-6 font-display text-[2.75rem] uppercase text-ink-foreground sm:text-6xl xl:text-7xl">
              Volta às aulas no{" "}
              <span className="text-pop-flame relative inline-block text-electric">
                modo anime!
                <span
                  className="absolute -bottom-2 left-0 h-2 w-full -skew-x-12 bg-flame"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base text-ink-foreground/85 sm:text-lg">
              Seu ano letivo merece um nível acima. Encontre materiais escolares com estampas dos
              seus universos favoritos.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                variant="flame"
                size="xl"
                asChild
                className="shadow-pop h-14 border-ink-foreground text-base hover:shadow-pop"
              >
                <Link to="/produtos">
                  Explorar produtos
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="ink"
                size="xl"
                asChild
                className="h-14 border-ink-foreground text-base shadow-none hover:shadow-none"
              >
                <Link to="/colecoes">Ver coleções</Link>
              </Button>
            </div>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
              {[
                ["7", "universos de anime"],
                ["17", "produtos selecionados"],
                ["100%", "curadoria anime"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-lg border-2 border-ink-foreground/30 bg-ink/60 px-2.5 py-3 text-center backdrop-blur-sm sm:px-3"
                >
                  <dt className="font-display text-2xl text-electric">{value}</dt>
                  <dd className="mt-1 text-[0.65rem] font-bold uppercase leading-tight tracking-wide text-ink-foreground/80 sm:text-xs">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-xl px-2 sm:px-0">
            <div
              className="speedlines pointer-events-none absolute -inset-10 text-electric/30"
              aria-hidden="true"
            />
            <div className="shadow-pop relative rotate-2 overflow-hidden rounded-2xl border-2 border-ink-foreground">
              <img
                src={"/produtos/hero.jpg"}
                alt="Mochila, cadernos, estojo, garrafa e canetas com estampas em estilo mangá"
                width={1400}
                height={1050}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -top-4 left-0 -rotate-6 rounded-lg border-2 border-ink-foreground bg-flame px-3 py-2 text-flame-foreground sm:-left-6">
              <p className="font-display text-lg leading-none">NOVO!</p>
              <p className="text-[0.65rem] font-bold uppercase tracking-wider">17 achados anime</p>
            </div>
            <div className="absolute -bottom-5 right-1 flex rotate-3 items-center gap-2 rounded-lg border-2 border-ink bg-card px-3 py-2 sm:-right-4">
              <Star className="size-5 shrink-0 fill-electric text-ink" />
              <p className="text-xs font-extrabold uppercase leading-tight text-ink">
                Selecionado
                <br />
                à mão
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa */}
      <div
        className="overflow-hidden border-b-2 border-ink bg-primary py-3 text-primary-foreground"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-sm uppercase">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((item, index) => (
            <span key={index} className="flex items-center gap-10">
              {item}
              <Sparkles className="size-4" />
            </span>
          ))}
        </div>
      </div>

      {/* Categorias */}
      <section className="container-store py-16 sm:py-20">
        <SectionHeading
          eyebrow="Categorias"
          kana="カテゴリー"
          title="Monte seu arsenal escolar"
          description="Da mochila ao adesivo, tudo com a cara do seu anime favorito."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/produtos"
              search={{ categoria: category.id }}
              className="group relative flex flex-col overflow-hidden rounded-xl border-2 border-ink bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-manga"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={category.image}
                  alt=""
                  width={600}
                  height={450}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute right-3 top-3 rounded-md bg-ink px-2 py-1 text-xs font-bold text-ink-foreground"
                  aria-hidden="true"
                >
                  {category.kana}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 border-t-2 border-ink p-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-sm uppercase text-ink sm:text-base">
                  {category.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-primary">
                  Ver produtos
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Mais vendidos */}
      <section className="border-y-2 border-ink bg-secondary/60">
        <div className="container-store py-16 sm:py-20">
          <SectionHeading
            eyebrow="Selecionados"
            kana="ベストセラー"
            title="Os favoritos da galera"
            description="Os favoritos da vitrine para esta volta às aulas."
            action={
              <Button variant="ink" className="h-11" asChild>
                <Link to="/produtos" search={{ maisVendidos: true }}>
                  Ver todos
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Coleções */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div
          className="halftone-fade pointer-events-none absolute inset-0 text-primary/50"
          aria-hidden="true"
        />
        <div className="container-store relative py-16 sm:py-20">
          <SectionHeading
            inverted
            eyebrow="Coleções por universo"
            kana="コレクション"
            title="Escolha o seu universo"
            description="Universos que marcaram gerações. Não são produtos oficiais nem licenciados."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {collections.map((collection, index) => (
              <Link
                key={collection.id}
                to="/produtos"
                search={{ anime: collection.id }}
                className={`group relative overflow-hidden rounded-xl border-2 border-ink-foreground/20 transition-all duration-300 hover:-translate-y-1 hover:border-electric ${index === 0 ? "col-span-2 md:row-span-2" : ""}`}
              >
                <img
                  src={collection.image}
                  alt=""
                  width={800}
                  height={1000}
                  loading="lazy"
                  className={`size-full object-cover transition-transform duration-500 group-hover:scale-105 ${index === 0 ? "aspect-[4/3] md:aspect-auto" : "aspect-[4/5]"}`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-electric">
                    {collection.theme}
                  </p>
                  <h3
                    className={`mt-1 font-display uppercase text-ink-foreground ${index === 0 ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"}`}
                  >
                    {collection.name}
                  </h3>
                </div>
              </Link>
            ))}
            <Link
              to="/colecoes"
              className="group flex aspect-[4/5] flex-col justify-between rounded-xl border-2 border-dashed border-ink-foreground/30 p-4 transition-colors hover:border-electric"
            >
              <span className="font-display text-4xl text-ink-foreground/20" aria-hidden="true">
                全部
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-electric">
                Todas as coleções
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Banner kit */}
      <section className="container-store py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-ink shadow-manga">
          <img
            src={"/produtos/kit-banner.jpg"}
            alt=""
            width={1400}
            height={788}
            loading="lazy"
            className="absolute inset-0 size-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-transparent" />
          <div className="relative max-w-xl px-6 py-14 sm:px-12 sm:py-20">
            <p className="inline-block -rotate-2 rounded-md bg-flame px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-flame-foreground">
              Monte seu kit anime
            </p>
            <h2 className="mt-5 font-display text-3xl uppercase text-ink-foreground sm:text-5xl">
              Monte seu kit <span className="text-electric">anime!</span>
            </h2>
            <p className="mt-4 text-lg text-ink-foreground/80">
              Mochila, estojo e adesivos combinando para começar o ano com estilo, item a item,
              do seu jeito.
            </p>
            <Button
              variant="flame"
              size="xl"
              asChild
              className="mt-8 w-full border-ink-foreground shadow-none hover:shadow-none sm:w-auto"
            >
              <Link to="/produtos">
                Ver produtos
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="border-t-2 border-ink bg-card">
        <div className="container-store grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3 lg:flex-col">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-accent text-primary shadow-manga-sm">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-extrabold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
