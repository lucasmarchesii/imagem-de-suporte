import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

import { Logo } from "@/components/store/logo";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-ink-foreground/70 transition-colors hover:text-electric";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        className="halftone-fade pointer-events-none absolute inset-0 text-primary/40"
        aria-hidden="true"
      />
      <div className="container-store relative grid gap-8 py-10 sm:gap-10 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div className="space-y-4">
          <Logo inverted />
          <p className="max-w-xs text-sm text-ink-foreground/70">
            Curadoria de volta às aulas no modo anime: mochilas, estojos, adesivos e vestuário
            selecionados à mão. Estampas inspiradas na cultura dos animes.
          </p>
        </div>

        <nav aria-label="Institucional" className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">
            Institucional
          </h2>
          <ul>
            <li>
              <Link to="/info/$slug" params={{ slug: "sobre" }} className={linkClass}>
                Sobre a Sekai Paper
              </Link>
            </li>
            <li>
              <Link to="/info/$slug" params={{ slug: "contato" }} className={linkClass}>
                Contato
              </Link>
            </li>
            <li>
              <Link to="/info/$slug" params={{ slug: "privacidade" }} className={linkClass}>
                Política de privacidade
              </Link>
            </li>
            <li>
              <Link to="/info/$slug" params={{ slug: "termos" }} className={linkClass}>
                Termos de uso
              </Link>
            </li>
            <li>
              <Link to="/info/$slug" params={{ slug: "aviso-de-afiliado" }} className={linkClass}>
                Aviso de afiliado
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">
            Contato
          </h2>
          <ul className="text-sm text-ink-foreground/70">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a
                href="mailto:lucasmarchesigomes82@gmail.com"
                className="inline-flex min-h-11 items-center break-all hover:text-electric"
              >
                lucasmarchesigomes82@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 shrink-0" />
              <a
                href="https://wa.me/5527997156325"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-electric"
              >
                WhatsApp 27 99715-6325
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">
            Como funciona
          </h2>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            #publi — Comprando pelos nossos links, você apoia a Sekai Paper sem pagar nada a mais:
            podemos receber comissão. Quem vende, entrega e cuida de troca e garantia é a loja do
            anúncio.
          </p>
        </div>
      </div>
      <div className="relative border-t border-ink-foreground/15">
        <div className="container-store flex flex-col gap-2 py-5 text-xs text-ink-foreground/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sekai Paper. Todos os direitos reservados.</p>
          <p className="max-w-2xl md:text-right">
            Fotos do produto anunciado, com ajuste leve de imagem; itens ilustrativos podem variar. Confira cor, medidas e valor final antes de finalizar.
            Produtos não oficiais nem licenciados; as marcas citadas pertencem aos seus titulares.
          </p>
        </div>
      </div>
    </footer>
  );
}
