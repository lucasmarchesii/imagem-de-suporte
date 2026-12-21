import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Digite um e-mail válido.");
      return;
    }
    setError(null);
    setEmail("");
    toast.success("Você está na lista!", {
      description: "Em breve você recebe novidades e promoções da Sekai Paper.",
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Seu e-mail
        </label>
        <Input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={error ? true : undefined}
          className="h-11 border-ink-foreground/25 bg-ink-foreground/10 text-ink-foreground placeholder:text-ink-foreground/50"
        />
        <Button type="submit" variant="flame" className="h-11 shrink-0">
          Quero receber
        </Button>
      </div>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-flame">
          {error}
        </p>
      ) : null}
    </form>
  );
}
