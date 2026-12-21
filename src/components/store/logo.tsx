import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9 shrink-0", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M36 8 16 36h13l-3 20 22-30H34z"
        className="fill-primary-foreground stroke-ink"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-lg", inverted ? "text-ink-foreground" : "text-ink")}>
          SEKAI <span className={inverted ? "text-electric" : "text-primary"}>PAPER</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.28em]",
            inverted ? "text-ink-foreground/60" : "text-muted-foreground",
          )}
        >
          Papelaria geek
        </span>
      </span>
    </span>
  );
}
