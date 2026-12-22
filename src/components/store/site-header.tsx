import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Logo } from "@/components/store/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinkClass =
  "flex min-h-11 items-center rounded-md px-2.5 py-2 text-sm font-bold text-ink transition-colors hover:bg-accent hover:text-primary data-[status=active]:text-primary";

const categoryLinks = [
  { label: "Mochilas", categoria: "mochilas" },
  { label: "Estojos", categoria: "estojos" },
  { label: "Acessórios", categoria: "acessorios" },
  { label: "Vestuário", categoria: "vestuario" },
] as const;

export function SiteHeader() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = term.trim();
    setSearchOpen(false);
    setTerm("");
    void navigate({ to: "/produtos", search: q ? { q } : {} });
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-background/95 backdrop-blur-md">
      <div className="bg-ink text-ink-foreground">
        <p className="container-store py-1.5 text-center text-xs font-semibold tracking-wide">
          #publi <span className="text-electric">·</span> comprando pelos nossos links, você apoia
          a Sekai Paper sem pagar nada a mais
        </p>
      </div>
      <div className="container-store flex h-16 items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-lg" className="size-11 lg:hidden" aria-label="Abrir menu">
              <Menu className="size-5!" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 border-r-2 border-ink">
            <SheetHeader>
              <SheetTitle className="text-left">
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4" aria-label="Menu principal">
              <SheetClose asChild>
                <Link to="/" className={navLinkClass} activeOptions={{ exact: true }}>
                  Início
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/produtos"
                  className={navLinkClass}
                  activeOptions={{ exact: true, includeSearch: true }}
                >
                  Todos os produtos
                </Link>
              </SheetClose>
              {categoryLinks.map((item) => (
                <SheetClose asChild key={item.categoria}>
                  <Link
                    to="/produtos"
                    search={{ categoria: item.categoria }}
                    className={navLinkClass}
                    activeOptions={{ includeSearch: true }}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Link to="/colecoes" className={navLinkClass}>
                  Coleções de Anime
                </Link>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" aria-label="Sekai Paper — página inicial" className="shrink-0">
          <Logo />
        </Link>

        <nav className="ml-4 hidden items-center lg:flex" aria-label="Menu principal">
          <Link to="/" className={navLinkClass} activeOptions={{ exact: true }}>
            Início
          </Link>
          <Link
            to="/produtos"
            className={navLinkClass}
            activeOptions={{ exact: true, includeSearch: true }}
          >
            Todos os produtos
          </Link>
          {categoryLinks.map((item) => (
            <Link
              key={item.categoria}
              to="/produtos"
              search={{ categoria: item.categoria }}
              className={navLinkClass}
              activeOptions={{ includeSearch: true }}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/colecoes" className={navLinkClass}>
            Coleções de Anime
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-11"
            aria-label={searchOpen ? "Fechar pesquisa" : "Pesquisar"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? <X className="size-5!" /> : <Search className="size-5!" />}
          </Button>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t border-border bg-card">
          <form onSubmit={handleSearch} className="container-store flex gap-2 py-3" role="search">
            <label htmlFor="header-search" className="sr-only">
              Pesquisar produtos
            </label>
            <Input
              id="header-search"
              autoFocus
              type="search"
              placeholder="Busque por mochila, estojo, Naruto..."
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              className="h-11"
            />
            <Button type="submit" variant="manga" className="h-11 shrink-0">
              Buscar
            </Button>
          </form>
        </div>
      ) : null}
    </header>
  );
}
