import { DawnBar } from "@/components/layout/DawnRibbon";
import { SITE } from "@/lib/site";
import { Link } from "@tanstack/react-router";

const LEGAL = [
  { to: "/mentions-legales", label: "Mentions légales" },
  { to: "/confidentialite", label: "Confidentialité" },
  { to: "/cookies", label: "Cookies" },
  { to: "/cgu", label: "CGU" },
  { to: "/protection-des-jeunes", label: "Protection des jeunes" },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-foam">
      <DawnBar />
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-8 md:px-8">
        <p className="text-xs tracking-[0.22em] text-almond uppercase">
          {SITE.kicker}
        </p>
        <p className="font-display mt-4 max-w-xl text-3xl leading-none font-bold tracking-tight md:text-5xl">
          {SITE.slogan.replace(".", "")}
        </p>
        <p className="mt-5 max-w-lg text-sm text-peach/90">
          {SITE.legalName}. Siège à {SITE.address.line}, {SITE.address.city}.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-xs tracking-widest text-almond uppercase">Écrire</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-2 block text-lg underline decoration-ember/60 underline-offset-4"
            >
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-peach">
              {SITE.phone}
            </a>
          </div>
          <div>
            <p className="text-xs tracking-widest text-almond uppercase">Réseaux</p>
            <ul className="mt-2 grid gap-1">
              {SITE.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-peach hover:text-foam"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-widest text-almond uppercase">Juridique</p>
            <ul className="mt-2 grid gap-1">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-peach hover:text-foam">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          className="font-display mt-16 flex flex-col leading-none font-extrabold tracking-[-0.07em] text-dusk select-none"
          aria-hidden="true"
        >
          <span className="text-[clamp(3.2rem,16vw,8rem)]">ÉLAN</span>
          <span className="text-[clamp(3.2rem,16vw,8rem)]">FÊH</span>
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-foam/10 pt-6 text-xs text-peach/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Tous droits réservés.</p>
          <p>
            Site conçu par{" "}
            <a
              href={SITE.maker.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foam underline decoration-ember underline-offset-4"
            >
              {SITE.maker.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
