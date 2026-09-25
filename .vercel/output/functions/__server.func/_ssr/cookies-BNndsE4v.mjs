import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as LegalShell } from "./LegalShell-BZ_BMJQE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cookies-BNndsE4v.js
var import_jsx_runtime = require_jsx_runtime();
function CookiesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LegalShell, {
		title: "Politique cookies",
		kicker: "Traceurs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Un cookie est un petit fichier déposé sur votre appareil. Élan Fêh n'installe ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "aucun cookie publicitaire, statistique ou de réseaux sociaux" }),
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cookie essentiel" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Lorsque vous cliquez sur « Compris » dans le bandeau, un indicateur nommé ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "elanfeh-cookies" }),
				" est stocké dans le",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "localStorage" }),
				" de votre navigateur. Il sert uniquement à ne plus afficher le bandeau. Il n'identifie pas votre personne."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cookies de l'hébergeur" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "L'infrastructure d'hébergement peut poser des cookies techniques de sécurité (répartition de charge, protection). Ils ne servent pas à vous profiler." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Refus" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Vous pouvez ignorer le bandeau, vider le stockage de votre navigateur, ou le paramétrer pour bloquer les cookies. Le site reste consultable." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Données" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Le traitement des messages envoyés via le formulaire est décrit dans la",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/confidentialite",
					children: "politique de confidentialité"
				}),
				"."
			] })
		]
	});
}
//#endregion
export { CookiesPage as component };
