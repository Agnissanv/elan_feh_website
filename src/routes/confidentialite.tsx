import { LegalShell } from "@/components/layout/LegalShell";
import { SITE } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/confidentialite")({
  component: PrivacyPage,
  head: () => ({
    meta: [{ title: "Politique de confidentialité — Élan Fêh" }],
  }),
});

function PrivacyPage() {
  return (
    <LegalShell title="Politique de confidentialité" kicker="Données personnelles">
      <p>
        Élan Fêh traite des données personnelles dans le respect de la loi
        ivoirienne n° 2013-450 du 19 juin 2013 relative à la protection des
        données à caractère personnel, sous le contrôle de l'Autorité de
        Régulation des Télécommunications de Côte d'Ivoire (ARTCI).
      </p>

      <h2>Responsable de traitement</h2>
      <p>
        {SITE.legalName}, {SITE.address.line}, {SITE.address.city}. Contact :{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>

      <h2>Données collectées</h2>
      <ul>
        <li>Formulaire de contact : nom, e-mail, téléphone éventuel, message, sujet.</li>
        <li>Candidatures futures (hors site) : identité, âge, commune, parcours.</li>
        <li>Données de navigation strictement techniques (voir <Link to="/cookies">cookies</Link>).</li>
      </ul>
      <p>
        Aucune donnée sensible (santé, opinions, religion) n'est demandée via ce
        site. Les dossiers de micro-bourse ou de protection des filles relèvent
        de procédures séparées, décrites dans la{" "}
        <Link to="/protection-des-jeunes">charte de protection des jeunes</Link>.
      </p>

      <h2>Finalités</h2>
      <ul>
        <li>Répondre aux messages et orienter vers le bon programme.</li>
        <li>Gérer un partenariat, un mentorat ou une demande de presse.</li>
        <li>Respecter nos obligations légales et de sécurité.</li>
      </ul>
      <p>Nous n'utilisons pas vos données à des fins publicitaires, ni ne les vendons.</p>

      <h2>Base et durée</h2>
      <p>
        La base est votre consentement (formulaire) et notre intérêt légitime à
        administrer l'association. Les messages de contact sont conservés 24
        mois après le dernier échange, sauf obligation contraire.
      </p>

      <h2>Destinataires</h2>
      <p>
        L'équipe d'Élan Fêh. Prestataires techniques d'hébergement (Vercel),
        strictement pour le fonctionnement du site. Pas de transfert commercial
        vers des tiers.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l'accès, la rectification, l'effacement, la
        limitation ou vous opposer au traitement, et retirer votre consentement
        à tout moment, en écrivant à {SITE.email}. Vous pouvez également saisir
        l'ARTCI en cas de difficulté.
      </p>

      <h2>Mineurs</h2>
      <p>
        Le public cible commence à 15 ans. Toute donnée concernant une personne
        de moins de 18 ans n'est traitée qu'avec l'implication d'un représentant
        légal, selon la charte de protection des jeunes.
      </p>
    </LegalShell>
  );
}
