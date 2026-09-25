import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function LegalShell({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main id="contenu" className="px-5 pt-32 pb-20 md:px-8">
        <article className="mx-auto max-w-3xl">
          <p className="text-xs tracking-[0.2em] text-lagoon uppercase">{kicker}</p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-ink md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-mist">
            Dernière mise à jour : 25 septembre 2026 ·{" "}
            <Link to="/" className="text-lagoon underline underline-offset-3">
              Retour à l'accueil
            </Link>
          </p>
          <div className="legal-prose mt-10">{children}</div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
