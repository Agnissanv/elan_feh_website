import { LegalShell } from "@/components/layout/LegalShell";
import { SITE } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/mentions-legales")({
  component: MentionsPage,
  head: () => ({
    meta: [{ title: "Mentions légales — Élan Fêh" }],
  }),
});

function MentionsPage() {
  return (
    <LegalShell title="Mentions légales" kicker="Informations légales">
      <h2>Éditeur du site</h2>
      <p>
        Le présent site est édité par l'<strong>{SITE.legalName}</strong>{" "}
        (ci-après « Élan Fêh »), organisation non gouvernementale de droit
        ivoirien, dont le siège social est situé {SITE.address.line},{" "}
        {SITE.address.city}, {SITE.address.country}.
      </p>
      <p>
        Courriel : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <br />
        Téléphone : {SITE.phone}
      </p>
      <p>
        Directeur de la publication : le Bureau exécutif d'Élan Fêh, agissant
        collectivement.
      </p>

      <h2>Conception et réalisation</h2>
      <p>
        Le site a été conçu et réalisé par{" "}
        <a href={SITE.maker.href} target="_blank" rel="noopener noreferrer">
          {SITE.maker.name}
        </a>
        .
      </p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133,
        Covina, CA 91723, États-Unis.
      </p>

      <h2>Objet</h2>
      <p>
        Ce site présente la mission, les programmes et les modalités de contact
        d'Élan Fêh. Il ne constitue pas une offre commerciale. Les formations,
        micro-bourses et places en Fermes Écoles font l'objet d'une sélection
        et de conventions distinctes.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L'ensemble des contenus (textes, structure, charte graphique, marque
        « Élan Fêh », slogan « Inspirer, Former, Impacter. ») est protégé. Toute
        reproduction non autorisée est interdite. Les photographies sont
        utilisées sous licences libres (Unsplash, Pexels) ou avec autorisation ;
        les crédits restent attachés à leurs auteurs.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Le site est soumis au droit de la République de Côte d'Ivoire. En cas
        de litige, et à défaut d'accord amiable, les juridictions d'Abidjan
        sont compétentes.
      </p>
    </LegalShell>
  );
}
