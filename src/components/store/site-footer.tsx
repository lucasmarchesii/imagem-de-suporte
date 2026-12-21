import { Link } from "@tanstack/react-router";
import { CreditCard, Instagram, Mail, MessageCircle, QrCode, Receipt, Youtube } from "lucide-react";

import { Logo } from "@/components/store/logo";
import { NewsletterForm } from "@/components/store/newsletter-form";

const linkClass = "text-sm text-ink-foreground/70 transition-colors hover:text-electric";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="halftone-fade pointer-events-none absolute inset-0 text-primary/40" aria-hidden="true" />
      <div className="container-store relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div className="space-y-4">
          <Logo inverted />
          <p className="max-w-xs text-sm text-ink-foreground/70">
            A papelaria geek para quem quer começar o ano letivo com os universos favoritos na mochila.
            Estampas originais, inspiradas na cultura dos animes.
          </p>
          <div className="flex gap-2">
            {[
              { href: "https://www.instagram.com/", label: "Instagram", icon: Instagram },
              { href: "https://www.youtube.com/", label: "YouTube", icon: Youtube },
              { href: "https://wa.me/", label: "WhatsApp", icon: MessageCircle },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-lg border border-ink-foreground/25 text-ink-foreground transition-colors hover:border-electric hover:text-electric"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Institucional" className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">Institucional</h2>
          <ul className="space-y-2">
            <li><Link to="/sobre" className={linkClass}>Sobre a Sekai Paper</Link></li>
            <li><Link to="/contato" className={linkClass}>Contato</Link></li>
            <li><Link to="/politica-de-privacidade" className={linkClass}>Política de privacidade</Link></li>
            <li><Link to="/trocas-e-devolucoes" className={linkClass}>Trocas e devoluções</Link></li>
            <li><Link to="/termos-de-uso" className={linkClass}>Termos de uso</Link></li>
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">Atendimento</h2>
          <ul className="space-y-2 text-sm text-ink-foreground/70">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a href="mailto:contato@sekaipaper.com.br" className="hover:text-electric">
                contato@sekaipaper.com.br
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 shrink-0" />
              (11) 4000-1234
            </li>
            <li>Segunda a sexta, das 9h às 18h</li>
          </ul>
          <h2 className="pt-3 text-xs font-extrabold uppercase tracking-[0.22em] text-electric">
            Formas de pagamento
          </h2>
          <ul className="flex flex-wrap gap-2 text-xs font-bold">
            <li className="flex items-center gap-1.5 rounded-md border border-ink-foreground/25 px-2.5 py-1.5">
              <QrCode className="size-4" /> Pix
            </li>
            <li className="flex items-center gap-1.5 rounded-md border border-ink-foreground/25 px-2.5 py-1.5">
              <CreditCard className="size-4" /> Cartão
            </li>
            <li className="flex items-center gap-1.5 rounded-md border border-ink-foreground/25 px-2.5 py-1.5">
              <Receipt className="size-4" /> Boleto
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-electric">
            Novidades e promoções
          </h2>
          <p className="text-sm text-ink-foreground/70">
            Cadastre seu e-mail e saiba primeiro dos lançamentos e cupons de volta às aulas.
          </p>
          <NewsletterForm />
        </div>
      </div>
      <div className="relative border-t border-ink-foreground/15">
        <div className="container-store flex flex-col gap-2 py-5 text-xs text-ink-foreground/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sekai Paper. Todos os direitos reservados.</p>
          <p className="max-w-2xl md:text-right">
            Produtos com estampas originais inspiradas em universos de anime. Não são produtos oficiais nem
            licenciados; as marcas citadas pertencem aos seus respectivos titulares.
          </p>
        </div>
      </div>
    </footer>
  );
}
