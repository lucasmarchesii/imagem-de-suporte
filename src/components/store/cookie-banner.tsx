import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const GTM_ID = "GTM-PM28ZBXN";
const KEY = "sekai-cookies";

function loadTagManager() {
  if (document.getElementById("gtm-script")) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

/** Só carrega o Tag Manager (e o Google Analytics) depois que a pessoa aceita os cookies de medição. */
export function CookieBanner() {
  const [choice, setChoice] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      saved = null;
    }
    setChoice(saved);
    if (saved === "aceito") loadTagManager();
  }, []);

  function decide(value: "aceito" | "recusado") {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* sem armazenamento: só vale nesta visita */
    }
    setChoice(value);
    if (value === "aceito") loadTagManager();
  }

  if (choice !== null) return null;

  return (
    <div role="dialog" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border-2 border-ink bg-card p-4 shadow-xl">
      <p className="text-sm">
        Usamos cookies apenas de medição, para saber quais páginas são mais vistas. Veja a{" "}
        <a href="/info/privacidade" className="font-bold underline">
          Política de Privacidade
        </a>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <Button onClick={() => decide("aceito")}>Aceitar</Button>
        <Button variant="outline" onClick={() => decide("recusado")}>
          Recusar
        </Button>
      </div>
    </div>
  );
}
