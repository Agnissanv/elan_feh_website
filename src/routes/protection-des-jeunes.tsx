import { LegalShell } from "@/components/layout/LegalShell";
import { SITE } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/protection-des-jeunes")({
  component: SafeguardingPage,
  head: () => ({
    meta: [{ title: "Protection des jeunes — Élan Fêh" }],
  }),
});

function SafeguardingPage() {
  return (
    <LegalShell title="Protection des jeunes" kicker="Sauvegarde">
      <p>
        Élan Fêh travaille avec des personnes de 15 à 30 ans, y compris des
        mineurs au regard du droit ivoirien (moins de 18 ans). Cette charte
        pose le cadre non négociable de leur protection.
      </p>

      <h2>Principes</h2>
      <ul>
        <li>Intérêt supérieur de la jeune personne.</li>
        <li>Équité de genre : aucune sélection qui reproduise le décrochage des filles.</li>
        <li>Tolérance zéro pour les violences, harcèlements et abus.</li>
        <li>Consentement éclairé, et celui du représentant légal si la personne a moins de 18 ans.</li>
      </ul>

      <h2>Encadrement</h2>
      <p>
        Les formateurs, mentors et bénévoles en contact régulier avec les
        jeunes sont identifiés. Les sessions se tiennent dans des lieux
        identifiés (conteneurs solaires, fermes-écoles, salles partenaires),
        jamais dans un domicile privé isolé.
      </p>

      <h2>Images et témoignages</h2>
      <p>
        Aucune photographie d'un mineur n'est publiée sans autorisation écrite
        du représentant légal. Les prénoms peuvent être abrégés. Un
        témoignage peut être anonymisé ou composé à partir de plusieurs
        parcours, et sera alors présenté comme tel.
      </p>

      <h2>Micro-bourses — Femmes d'Avenir</h2>
      <p>
        Les micro-bourses visent le maintien scolaire. Elles ne sont jamais
        conditionnées à une contrepartie indue. Le versement passe par un
        circuit traçable (établissement, tuteur, ou jeune majeure).
      </p>

      <h2>Signalement</h2>
      <p>
        Toute personne — jeune, parent, partenaire — peut signaler un fait
        préoccupant à <a href={`mailto:${SITE.email}`}>{SITE.email}</a> avec
        pour objet « Protection ». Élan Fêh oriente, si besoin, vers les
        services sociaux et les autorités compétentes.
      </p>

      <h2>Partenaires</h2>
      <p>
        Mentors, entreprises d'accueil et fermes hôtes s'engagent par écrit
        sur cette charte avant tout contact avec les jeunes.
      </p>
    </LegalShell>
  );
}
