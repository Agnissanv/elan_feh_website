import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as SITE } from "./SiteHeader-D06BXh9f.mjs";
import { t as LegalShell } from "./LegalShell-BZ_BMJQE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/confidentialite-DIvUnp62.js
var import_jsx_runtime = require_jsx_runtime();
function PrivacyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LegalShell, {
		title: "Politique de confidentialité",
		kicker: "Données personnelles",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Élan Fêh traite des données personnelles dans le respect de la loi ivoirienne n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel, sous le contrôle de l'Autorité de Régulation des Télécommunications de Côte d'Ivoire (ARTCI)." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Responsable de traitement" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				SITE.legalName,
				", ",
				SITE.address.line,
				", ",
				SITE.address.city,
				". Contact :",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `mailto:${SITE.email}`,
					children: SITE.email
				}),
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Données collectées" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Formulaire de contact : nom, e-mail, téléphone éventuel, message, sujet." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Candidatures futures (hors site) : identité, âge, commune, parcours." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					"Données de navigation strictement techniques (voir ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cookies",
						children: "cookies"
					}),
					")."
				] })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Aucune donnée sensible (santé, opinions, religion) n'est demandée via ce site. Les dossiers de micro-bourse ou de protection des filles relèvent de procédures séparées, décrites dans la",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/protection-des-jeunes",
					children: "charte de protection des jeunes"
				}),
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Finalités" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Répondre aux messages et orienter vers le bon programme." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Gérer un partenariat, un mentorat ou une demande de presse." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Respecter nos obligations légales et de sécurité." })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nous n'utilisons pas vos données à des fins publicitaires, ni ne les vendons." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Base et durée" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La base est votre consentement (formulaire) et notre intérêt légitime à administrer l'association. Les messages de contact sont conservés 24 mois après le dernier échange, sauf obligation contraire." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Destinataires" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "L'équipe d'Élan Fêh. Prestataires techniques d'hébergement (Vercel), strictement pour le fonctionnement du site. Pas de transfert commercial vers des tiers." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Vos droits" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Vous pouvez demander l'accès, la rectification, l'effacement, la limitation ou vous opposer au traitement, et retirer votre consentement à tout moment, en écrivant à ",
				SITE.email,
				". Vous pouvez également saisir l'ARTCI en cas de difficulté."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Mineurs" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le public cible commence à 15 ans. Toute donnée concernant une personne de moins de 18 ans n'est traitée qu'avec l'implication d'un représentant légal, selon la charte de protection des jeunes." })
		]
	});
}
//#endregion
export { PrivacyPage as component };
