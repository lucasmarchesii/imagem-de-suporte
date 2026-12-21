import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

import { Logo } from "@/components/store/logo";

const linkClass = "text-sm text-ink-foreground/70 transition-colors hover:text-electric";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        className="halftone-fade pointer-events-none absolute inset-0 text-primary/40"
        aria-hidden="true"
      />
      <div className="container-store relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div className="space-y-4">
          <Logo inverted />
          <p className="max-w-xs text-sm text-ink-foreground/70">
            Vitrine de volta às aulas no modo anime: produtos selecionados à mão, com compra feita
            na loja parceira. Estampas inspiradas na cultura dos animes.
          </p>
        </div>

        <nav aria-label="Institucional" className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">
            Institucional
          </h2>
          <ul className="space-y-2">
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
          <ul className="space-y-2 text-sm text-ink-foreground/70">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a
                href="mailto:lucasmarchesigomes82@gmail.com"
                className="break-all hover:text-electric"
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
                className="hover:text-electric"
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
            #publi — A Sekai Paper participa de programas de afiliados. Ao comprar pelos links,
            posso receber comissão sem custo adicional para você. Preços e disponibilidade podem
            mudar na loja parceira. Os produtos são vendidos e entregues pela loja parceira; trocas
            e garantia são com ela. Não são produtos oficiais nem licenciados das franquias citadas.
          </p>
        </div>
      </div>
      <div className="relative border-t border-ink-foreground/15">
        <div className="container-store flex flex-col gap-2 py-5 text-xs text-ink-foreground/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sekai Paper. Todos os direitos reservados.</p>
          <p className="max-w-2xl md:text-right">
            Imagens ilustrativas; confira as fotos reais, preço e frete na página do produto na loja
            parceira. As marcas citadas pertencem aos seus respectivos titulares.
          </p>
        </div>
      </div>
    </footer>
  );
}
