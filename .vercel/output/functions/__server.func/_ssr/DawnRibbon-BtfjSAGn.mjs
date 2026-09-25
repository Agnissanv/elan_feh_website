import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/DawnRibbon-BtfjSAGn.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function DawnRibbon() {
	const bands = [
		"var(--color-ember)",
		"var(--color-peach)",
		"var(--color-almond)",
		"var(--color-lagoon)",
		"var(--color-ink)"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "dawn-ribbon is-top md:hidden",
		"aria-hidden": "true",
		children: bands.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { background: c } }, c))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "dawn-ribbon is-side hidden md:flex",
		"aria-hidden": "true",
		children: bands.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { background: c } }, c))
	})] });
}
function DawnBar({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex h-1.5 overflow-hidden ${className}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 bg-ember" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 bg-peach" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 bg-almond" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 bg-lagoon" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 bg-ink" })
		]
	});
}
//#endregion
export { DawnRibbon as n, cn as r, DawnBar as t };
