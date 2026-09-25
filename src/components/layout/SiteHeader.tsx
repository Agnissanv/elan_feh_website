import { Mark } from "@/components/Mark";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function SiteHeader({ inverted = false }: { inverted?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !inverted || scrolled || open;

  return (
    <header
      className={cn(
        "fixed top-3 right-3 left-3 z-50 md:top-4 md:right-6 md:left-8",
        "transition-[background,box-shadow,color] duration-200",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 md:px-4",
          solid
            ? "bg-foam/92 text-ink shadow-[var(--shadow-border)] backdrop-blur-md"
            : "bg-ink/20 text-foam backdrop-blur-sm",
        )}
      >
        <Link
          to="/"
          className="flex min-h-11 items-center gap-2.5 rounded-xl px-1"
          onClick={() => setOpen(false)}
        >
          <Mark onDark={!solid} className="size-9" />
          <span className="font-display text-lg font-bold tracking-tight">
            Élan Fêh
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium opacity-80 transition-opacity hover:opacity-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#contact"
            className={cn(
              "hidden min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-transform duration-150 active:scale-[0.96] sm:inline-flex",
              solid ? "bg-ember text-foam" : "bg-foam text-ink",
            )}
          >
            Nous écrire
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="mt-2 rounded-2xl bg-foam p-4 text-ink shadow-[var(--shadow-lift)] lg:hidden"
        >
          <nav className="grid gap-1" aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center rounded-xl px-3 font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#contact"
              className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-ember font-semibold text-foam"
              onClick={() => setOpen(false)}
            >
              Nous écrire
            </a>
            <p className="px-3 pt-3 text-xs tracking-wider text-mist uppercase">
              {SITE.kicker}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
