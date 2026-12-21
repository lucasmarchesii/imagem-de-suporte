import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/store/page-shell";
import { collections, products } from "@/data/catalog";

export const Route = createFileRoute("/colecoes")({
  head: () => ({
    meta: [
      { title: "Coleções de anime — Sekai Paper" },
      {
        name: "description",
        content:
          "Achados de One Piece, Naruto, Pokémon, Demon Slayer, Dragon Ball, Jujutsu Kaisen e Studio Ghibli para montar seu material escolar.",
      },
      { property: "og:title", content: "Coleções de anime — Sekai Paper" },
      {
        property: "og:description",
        content: "Escolha seu universo e monte o material escolar inteiro no mesmo tema.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Coleções de anime"
        kana="アニメ"
        title="Escolha o seu universo"
        description="Achados inspirados nos animes favoritos da galera, selecionados à mão. Não são produtos oficiais nem licenciados."
      />
      <div className="container-store grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => {
          const count = products.filter((product) => product.collection === collection.id).length;
          return (
            <Link
              key={collection.id}
              to="/produtos"
              search={{ anime: collection.id }}
              className="group flex flex-col overflow-hidden rounded-xl border-2 border-ink bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-manga"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                <img
                  src={collection.image}
                  alt=""
                  width={800}
                  height={600}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md border-2 border-ink bg-card px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-ink">
                  {count} {count === 1 ? "produto" : "produtos"}
                </span>
              </div>
              <div className="flex flex-1 flex-col border-t-2 border-ink p-5">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-primary">
                  {collection.theme}
                </p>
                <h2 className="mt-1 font-display text-xl uppercase text-ink">{collection.name}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-primary">
                  Ver produtos
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
