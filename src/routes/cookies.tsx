import { LegalShell } from "@/components/layout/LegalShell";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/cookies")({
  component: CookiesPage,
  head: () => ({
    meta: [{ title: "Politique cookies — Élan Fêh" }],
  }),
});

function CookiesPage() {
  return (
    <LegalShell title="Politique cookies" kicker="Traceurs">
      <p>
        Un cookie est un petit fichier déposé sur votre appareil. Élan Fêh
        n'installe <strong>aucun cookie publicitaire, statistique ou de réseaux
        sociaux</strong>.
      </p>

      <h2>Cookie essentiel</h2>
      <p>
        Lorsque vous cliquez sur « Compris » dans le bandeau, un indicateur
        nommé <code>elanfeh-cookies</code> est stocké dans le{" "}
        <em>localStorage</em> de votre navigateur. Il sert uniquement à ne plus
        afficher le bandeau. Il n'identifie pas votre personne.
      </p>

      <h2>Cookies de l'hébergeur</h2>
      <p>
        L'infrastructure d'hébergement peut poser des cookies techniques de
        sécurité (répartition de charge, protection). Ils ne servent pas à vous
        profiler.
      </p>

      <h2>Refus</h2>
      <p>
        Vous pouvez ignorer le bandeau, vider le stockage de votre navigateur,
        ou le paramétrer pour bloquer les cookies. Le site reste consultable.
      </p>

      <h2>Données</h2>
      <p>
        Le traitement des messages envoyés via le formulaire est décrit dans la{" "}
        <Link to="/confidentialite">politique de confidentialité</Link>.
      </p>
    </LegalShell>
  );
}
