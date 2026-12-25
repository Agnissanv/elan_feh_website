import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const KEY = "elanfeh-cookies";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(KEY) !== "ok");
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Bandeau cookies"
      className="fixed right-3 bottom-4 left-3 z-50 flex items-center gap-3 rounded-2xl bg-ink/95 p-3 text-foam shadow-[var(--shadow-lift)] backdrop-blur-md md:right-6 md:bottom-6 md:left-auto md:block md:max-w-sm md:p-4"
    >
      <p className="text-xs leading-relaxed text-peach md:text-sm">
        Cookies essentiels seulement, pour retenir ce choix. Aucun traceur.{" "}
        <Link to="/cookies" className="underline decoration-ember underline-offset-3">
          Détails
        </Link>
        .
      </p>
      <div className="flex shrink-0 items-center gap-3 md:mt-2">
        <Button
          tone="ember"
          className="min-h-10 px-4"
          onClick={() => {
            try {
              localStorage.setItem(KEY, "ok");
            } catch {
              /* ignore */
            }
            setVisible(false);
          }}
        >
          Compris
        </Button>
        <Link
          to="/confidentialite"
          className="hidden text-xs text-almond underline underline-offset-4 md:inline"
        >
          Confidentialité
        </Link>
      </div>
    </div>
  );
}
