import { LegalShell } from "@/components/layout/LegalShell";
import { SITE } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/cgu")({
  component: CguPage,
  head: () => ({
    meta: [{ title: "Conditions générales d'utilisation — Élan Fêh" }],
  }),
});

function CguPage() {
  return (
    <LegalShell title="Conditions générales d'utilisation" kicker="CGU">
      <p>
        L'accès au site implique l'acceptation des présentes conditions.
        Élan Fêh peut les actualiser ; la date en tête de page fait foi.
      </p>

      <h2>Accès</h2>
      <p>
        Le site est accessible gratuitement, hors coûts de connexion. Nous
        visons une disponibilité continue sans la garantir (maintenance,
        force majeure, défaillance réseau).
      </p>

      <h2>Usages interdits</h2>
      <ul>
        <li>Usurper l'identité d'Élan Fêh ou de ses bénéficiaires.</li>
        <li>Déposer un contenu illicite, haineux, ou portant atteinte à un mineur.</li>
        <li>Tenter d'accéder aux systèmes d'information de l'ONG.</li>
        <li>Moissonner le site de façon massive et automatisée.</li>
      </ul>

      <h2>Candidatures et sélections</h2>
      <p>
        Remplir le formulaire de contact ne crée aucun droit à une place en
        formation, à une micro-bourse ou à un partenariat. Chaque programme
        a ses critères, communiqués lors de l'instruction du dossier.
      </p>

      <h2>Contenus</h2>
      <p>
        Les textes décrivent l'action d'Élan Fêh de bonne foi. Les chiffres
        d'impact présentés peuvent être actualisés. Les photographies
        illustrent l'univers des programmes ; elles n'identifient pas
        nécessairement des bénéficiaires nommés, sauf mention contraire.
      </p>

      <h2>Responsabilité</h2>
      <p>
        Les liens vers des sites tiers (réseaux sociaux, {SITE.maker.name})
        n'engagent pas Élan Fêh. L'utilisateur reste responsable de son
        matériel et de la protection de ses identifiants e-mail.
      </p>

      <h2>Autres documents</h2>
      <p>
        Les CGU se lisent avec les{" "}
        <Link to="/mentions-legales">mentions légales</Link>, la{" "}
        <Link to="/confidentialite">confidentialité</Link> et la{" "}
        <Link to="/protection-des-jeunes">protection des jeunes</Link>.
      </p>
    </LegalShell>
  );
}
