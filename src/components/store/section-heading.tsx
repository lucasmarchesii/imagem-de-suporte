import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  kana,
  eyebrow,
  title,
  description,
  action,
  inverted = false,
}: {
  kana?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  inverted?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p
          className={cn(
            "flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]",
            inverted ? "text-electric" : "text-primary",
          )}
        >
          <span className="inline-block h-0.5 w-8 bg-flame" aria-hidden="true" />
          {eyebrow}
          {kana ? (
            <span
              className={inverted ? "text-ink-foreground/40" : "text-muted-foreground"}
              aria-hidden="true"
            >
              {kana}
            </span>
          ) : null}
        </p>
        <h2
          className={cn(
            "mt-3 font-display text-3xl uppercase sm:text-4xl",
            inverted ? "text-ink-foreground" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-3 text-base",
              inverted ? "text-ink-foreground/70" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
