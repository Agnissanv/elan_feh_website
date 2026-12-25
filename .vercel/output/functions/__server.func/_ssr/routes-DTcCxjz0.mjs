import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as cn, t as DawnBar } from "./DawnRibbon-BtfjSAGn.mjs";
import { a as ArrowUpRight, i as MapPin, o as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as SUBJECTS, c as TESTIMONIAL, i as STEPS, l as VALUES, n as PROGRAMS, o as SiteFooter, r as SITE, s as SiteHeader, t as CHALLENGES } from "./SiteHeader-D06BXh9f.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Button } from "./router-CgzjPHis.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DTcCxjz0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactForm() {
	const [sent, setSent] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	function onSubmit(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") ?? "").trim();
		const email = String(data.get("email") ?? "").trim();
		const subject = String(data.get("subject") ?? "").trim();
		const message = String(data.get("message") ?? "").trim();
		const consent = data.get("consent");
		if (!name || !email || !message || !consent) {
			toast.error("Complétez le nom, l'e-mail, le message et le consentement.");
			return;
		}
		setBusy(true);
		const body = encodeURIComponent(`Nom : ${name}\nE-mail : ${email}\nTéléphone : ${String(data.get("phone") ?? "")}\nSujet : ${subject}\n\n${message}`);
		const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject || "Contact Élan Fêh")}&body=${body}`;
		window.location.href = href;
		setSent(true);
		setBusy(false);
		toast.success("Votre client e-mail s'ouvre avec le message prêt.");
		form.reset();
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-almond/40 p-8 text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl font-bold",
				children: "Message prêt."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-mist",
				children: [
					"Si l'e-mail ne s'est pas ouvert, écrivez-nous directement à",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "underline decoration-ember underline-offset-3",
						href: `mailto:${SITE.email}`,
						children: SITE.email
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-6",
				tone: "ink",
				onClick: () => setSent(false),
				children: "Écrire un autre message"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1.5 text-sm font-medium",
				children: ["Nom et prénom", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "name",
					required: true,
					autoComplete: "name",
					className: "min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1.5 text-sm font-medium",
					children: ["E-mail", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "email",
						type: "email",
						required: true,
						autoComplete: "email",
						className: "min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1.5 text-sm font-medium",
					children: ["Téléphone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "phone",
						type: "tel",
						autoComplete: "tel",
						className: "min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1.5 text-sm font-medium",
				children: ["Sujet", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					name: "subject",
					className: "min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember",
					defaultValue: SUBJECTS[0],
					children: SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1.5 text-sm font-medium",
				children: ["Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "message",
					required: true,
					rows: 5,
					className: "rounded-2xl bg-foam px-4 py-3 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm text-mist",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "consent",
					type: "checkbox",
					required: true,
					className: "mt-1 size-4 accent-ember"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"J'accepte que mes données soient utilisées pour me recontacter, selon la",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/confidentialite",
						className: "text-lagoon underline underline-offset-3",
						children: "politique de confidentialité"
					}),
					"."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				tone: "ember",
				disabled: busy,
				className: "mt-2 w-full sm:w-auto",
				children: "Envoyer le message"
			})
		]
	});
}
function Reveal({ children, className, delay = 0 }) {
	const ref = (0, import_react.useRef)(null);
	const [on, setOn] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setOn(true);
				io.disconnect();
			}
		}, {
			threshold: .16,
			rootMargin: "0px 0px -8% 0px"
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cn("reveal", on && "reveal-on", className),
		style: delay ? { transitionDelay: `${delay}ms` } : void 0,
		children
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { inverted: true }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "contenu",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Why, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mission, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journey, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Voice, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative isolate min-h-[100svh] overflow-hidden bg-ink text-foam",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/hero.jpg",
				alt: "Jeune femme concentrée devant un ordinateur portable",
				className: "hero-ken absolute inset-0 size-full object-cover outline-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/25" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-28 md:px-8 md:pb-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs tracking-[0.28em] text-peach uppercase",
							children: [SITE.kicker, " · YOPOUGON · KORHOGO"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display mt-4 text-6xl font-extrabold tracking-[-0.05em] text-foam sm:text-7xl md:text-8xl",
							children: ["Élan ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-peach",
								children: "Fêh"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-5 max-w-xl text-lg text-peach md:text-xl",
							children: [
								"En baoulé, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Fêh" }),
								" dit le renouveau, le bien-être, la lumière. Nous la mettons entre les mains des jeunes ivoiriens de 15 à 30 ans."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "word-train mt-8 text-2xl text-foam md:text-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Inspirer" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-ember",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Former" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-ember",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Impacter" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#programmes",
								className: "inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-6 text-sm font-semibold text-foam transition-transform duration-150 active:scale-[0.96]",
								children: ["Les trois programmes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								className: "inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-foam ring-1 ring-foam/40 transition-transform duration-150 active:scale-[0.96]",
								children: "Devenir partenaire"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DawnBar, { className: "absolute right-0 bottom-0 left-0" })
		]
	});
}
function Why() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "pourquoi",
		className: "scroll-mt-28 px-5 py-20 md:px-8 md:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.22em] text-lagoon uppercase",
					children: "Pourquoi Élan Fêh"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display mt-4 text-[clamp(4.5rem,14vw,9rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-ink",
					children: ["60", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-ember",
						children: "%"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-4 max-w-lg text-3xl font-bold md:text-4xl",
					children: "de la Côte d'Ivoire a moins de vingt-cinq ans."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-lg text-mist",
					children: "Une génération majoritaire, encore trop souvent hors des salles machine, hors des fermes viables, hors de l'école. Nous travaillons là où le chiffre devient un visage : à Yopougon et dans le Poro."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 80,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/market.jpg",
							alt: "Marché ouest-africain vu du ciel, énergie urbaine",
							className: "col-span-2 h-48 w-full rounded-3xl object-cover md:h-56"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/fabric.jpg",
							alt: "Étoffes wax, matière et couleur",
							className: "h-40 w-full rounded-3xl object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/cashew.jpg",
							alt: "Pomme de cajou encore sur l'arbre",
							className: "h-40 w-full rounded-3xl object-cover"
						})
					]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3",
			children: CHALLENGES.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i * 90,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "h-full rounded-3xl bg-foam p-6 shadow-[var(--shadow-border)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl font-bold",
						children: c.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-mist",
						children: c.text
					})]
				})
			}, c.title))
		})]
	});
}
function Mission() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "mission",
		className: "scroll-mt-28 bg-ink px-5 py-20 text-foam md:px-8 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.22em] text-almond uppercase",
					children: "Boussole"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-3 max-w-3xl text-4xl font-bold md:text-6xl",
					children: "Une jeunesse autonome, leader de son développement."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 grid gap-10 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.2em] text-peach uppercase",
						children: "Vision"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg leading-relaxed text-peach",
						children: "Une jeunesse ivoirienne actrice de la transition écologique et numérique — pas spectatrice des plans écrits ailleurs."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: 80,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.2em] text-peach uppercase",
							children: "Mission"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-lg leading-relaxed text-peach",
							children: [
								"Offrir aux jeunes de ",
								SITE.ageRange,
								" en situation de vulnérabilité des formations pratiques — métiers du numérique, artisanat vert, entrepreneuriat — et un accompagnement vers l'emploi ou l'auto-emploi."
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-14 grid grid-cols-2 gap-3 md:grid-cols-4",
					children: VALUES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl bg-dusk px-4 py-5 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: v.tint === "ember" ? "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-ember" : v.tint === "peach" ? "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-peach" : v.tint === "almond" ? "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-almond" : "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-lagoon" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg font-bold",
							children: v.label
						})]
					}, v.label))
				})
			]
		})
	});
}
function Programs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "programmes",
		className: "scroll-mt-28 py-8 md:py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-5 md:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.22em] text-lagoon uppercase",
				children: "Trois axes"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mt-3 max-w-2xl text-4xl font-bold md:text-5xl",
				children: "Le numérique, la terre, les filles."
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto mt-12 max-w-6xl px-5 md:px-8",
			children: PROGRAMS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				id: p.id,
				className: "grid items-stretch gap-0 overflow-hidden rounded-[2rem] bg-foam shadow-[var(--shadow-border)] not-last:mb-8 md:grid-cols-2 md:not-last:mb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: i % 2 === 1 ? "md:order-2" : "",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p.image,
						alt: p.imageAlt,
						className: "h-64 w-full object-cover md:h-full min-h-72"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-center p-7 md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-ember text-sm font-bold tracking-[0.2em]",
							children: p.roman
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display mt-2 text-3xl font-bold md:text-4xl",
							children: p.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 flex items-center gap-2 text-sm text-lagoon",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 shrink-0" }), p.place]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-mist",
							children: p.aim
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 rounded-2xl bg-paper p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-[0.18em] text-ember uppercase",
									children: "Projet phare"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display mt-1 text-xl font-bold",
									children: p.flagship
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-mist",
									children: p.flagshipText
								})
							]
						})
					]
				})]
			}, p.id))
		})]
	});
}
function Journey() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "parcours",
		className: "scroll-mt-28 relative overflow-hidden px-5 py-20 md:px-8 md:py-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/journey.jpg",
				alt: "Mains plantant un jeune arbre",
				className: "absolute inset-0 size-full object-cover opacity-15 outline-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-paper/80" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-6xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.22em] text-lagoon uppercase",
						children: "Le parcours"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display mt-3 text-4xl font-bold md:text-5xl",
						children: "Accueillir. Former. Lancer."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-12 grid gap-6 md:grid-cols-3",
						children: STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-[1.75rem] bg-foam p-7 shadow-[var(--shadow-border)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-5xl font-extrabold text-peach",
										children: s.n
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display mt-4 text-2xl font-bold",
										children: s.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-mist",
										children: s.text
									})
								]
							})
						}, s.n))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 overflow-hidden rounded-[1.75rem]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/solar-wide.jpg",
							alt: "Rangées de panneaux solaires, énergie du projet Un Kit, Un Avenir",
							className: "h-56 w-full object-cover md:h-72"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-mist",
						children: "Les salles Code & Tech' tiennent sur le soleil : deux conteneurs, des panneaux, des machines. Pas une promesse hors-sol."
					})] })
				]
			})
		]
	});
}
function Voice() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "voix",
		className: "scroll-mt-28 bg-peach/30 px-5 py-20 md:px-8 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: TESTIMONIAL.portrait,
				alt: TESTIMONIAL.portraitAlt,
				className: "h-[28rem] w-full rounded-[2rem] object-cover object-top"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: 80,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.22em] text-ember uppercase",
						children: "Une voix · pas un slogan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
						className: "font-display mt-5 text-3xl leading-snug font-semibold tracking-tight md:text-4xl",
						children: TESTIMONIAL.quote
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: TESTIMONIAL.author
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-mist uppercase",
							children: TESTIMONIAL.meta
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 border-t border-ink/10 pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-6xl font-extrabold tracking-tight",
							children: [TESTIMONIAL.figure, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-3xl text-ember",
								children: TESTIMONIAL.unit
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-mist",
							children: TESTIMONIAL.figureLabel
						})]
					})
				]
			})]
		})
	});
}
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "scroll-mt-28 px-5 py-20 md:px-8 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.22em] text-lagoon uppercase",
					children: "Écrire au bureau"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-3 text-4xl font-bold md:text-5xl",
					children: "Un kit, une ferme, une bourse commencent par un message."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-mist",
					children: "Mentors, mécènes, familles, jeunes : le siège est à Yopougon, Bel-Air. Les formations se tiennent aussi à Korhogo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-8 grid gap-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-lagoon uppercase",
							children: "Courriel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${SITE.email}`,
							className: "mt-1 inline-flex items-center gap-1 text-lg font-semibold underline decoration-ember/50 underline-offset-4",
							children: [SITE.email, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-lagoon uppercase",
							children: "Siège"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: [
								SITE.address.line,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								SITE.address.city,
								", ",
								SITE.address.country
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-lagoon uppercase",
							children: "Zones d'intervention"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: SITE.zones.join(" · ")
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/tech-class.jpg",
					alt: "Salle informatique, une jeune femme au travail",
					className: "mt-8 h-48 w-full rounded-3xl object-cover"
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 80,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-[2rem] bg-peach/35 p-6 md:p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})
				})
			})]
		})
	});
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };
