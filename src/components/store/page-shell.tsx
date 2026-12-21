import type { ReactNode } from "react";

/** Cabeçalho escuro padrão das páginas internas. */
export function PageHero({
  kana,
  eyebrow,
  title,
  description,
}: {
  kana?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink bg-ink text-ink-foreground">
      <div
        className="halftone-fade pointer-events-none absolute inset-0 text-primary/60"
        aria-hidden="true"
      />
      {kana ? (
        <span
          className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 font-display text-8xl text-ink-foreground/10 md:block"
          aria-hidden="true"
        >
          {kana}
        </span>
      ) : null}
      <div className="container-store relative py-10 sm:py-14">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-electric">
          <span className="inline-block h-0.5 w-8 bg-flame" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl uppercase sm:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-ink-foreground/70">{description}</p>
        ) : null}
      </div>
    </section>
  );
}

export function ProsePage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} {...(description ? { description } : {})} />
      <div className="container-store py-12">
        <div className="max-w-3xl space-y-6 text-base leading-relaxed text-foreground [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted-foreground [&_ul]:space-y-1 [&_ul]:text-muted-foreground">
          {children}
        </div>
      </div>
    </>
  );
}
