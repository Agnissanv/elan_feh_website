import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as SITE } from "./SiteHeader-D06BXh9f.mjs";
import { t as LegalShell } from "./LegalShell-BZ_BMJQE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mentions-legales-CEkWGqnc.js
var import_jsx_runtime = require_jsx_runtime();
function MentionsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LegalShell, {
		title: "Mentions légales",
		kicker: "Informations légales",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Éditeur du site" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Le présent site est édité par l'",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: SITE.legalName }),
				" ",
				"(ci-après « Élan Fêh »), organisation non gouvernementale de droit ivoirien, dont le siège social est situé ",
				SITE.address.line,
				",",
				" ",
				SITE.address.city,
				", ",
				SITE.address.country,
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Courriel : ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `mailto:${SITE.email}`,
					children: SITE.email
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Téléphone : ",
				SITE.phone
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Directeur de la publication : le Bureau exécutif d'Élan Fêh, agissant collectivement." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Conception et réalisation" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Le site a été conçu et réalisé par",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: SITE.maker.href,
					target: "_blank",
					rel: "noopener noreferrer",
					children: SITE.maker.name
				}),
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Hébergement" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Objet" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ce site présente la mission, les programmes et les modalités de contact d'Élan Fêh. Il ne constitue pas une offre commerciale. Les formations, micro-bourses et places en Fermes Écoles font l'objet d'une sélection et de conventions distinctes." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Propriété intellectuelle" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "L'ensemble des contenus (textes, structure, charte graphique, marque « Élan Fêh », slogan « Inspirer, Former, Impacter. ») est protégé. Toute reproduction non autorisée est interdite. Les photographies sont utilisées sous licences libres (Unsplash, Pexels) ou avec autorisation ; les crédits restent attachés à leurs auteurs." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Droit applicable" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le site est soumis au droit de la République de Côte d'Ivoire. En cas de litige, et à défaut d'accord amiable, les juridictions d'Abidjan sont compétentes." })
		]
	});
}
//#endregion
export { MentionsPage as component };
