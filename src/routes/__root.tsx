import { CookieBanner } from "@/components/layout/CookieBanner";
import { DawnRibbon } from "@/components/layout/DawnRibbon";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { AuthProvider } from "@/lib/auth/provider";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Élan Fêh — Inspirer, Former, Impacter." },
      {
        name: "description",
        content:
          "ONG ivoirienne pour l'autonomisation des jeunes de 15 à 30 ans. Code & Tech' à Abidjan, Fermes Écoles dans le Poro, mentorat Femmes d'Avenir.",
      },
      { name: "theme-color", content: "#212E53" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="fr" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-paper font-sans text-ink">
        <PreviewHostBridge />
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <DawnRibbon />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <CookieBanner />
        <Toaster position="bottom-right" toastOptions={{ className: "font-sans" }} />
        <Scripts />
      </body>
    </html>
  );
}
