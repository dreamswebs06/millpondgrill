import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, n as useScroll, r as motion, t as useTransform } from "../_libs/framer-motion.mjs";
import { _ as Download, a as Tv, b as Car, c as Send, d as Music, f as Menu, g as Drumstick, h as Facebook, i as Users, l as Quote, m as Instagram, n as Utensils, o as Sun, p as MapPin, r as UtensilsCrossed, s as Star, t as X, u as Phone, v as Clock, x as Beer, y as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as string, t as object } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B7E3qFKF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var links = [
	{
		href: "#home",
		label: "Home"
	},
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#menu",
		label: "Menu"
	},
	{
		href: "#specials",
		label: "Specials"
	},
	{
		href: "#gallery",
		label: "Gallery"
	},
	{
		href: "#reviews",
		label: "Reviews"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
function Nav() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 30);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.header, {
		initial: {
			y: -30,
			opacity: 0
		},
		animate: {
			y: 0,
			opacity: 1
		},
		transition: {
			duration: .6,
			ease: "easeOut"
		},
		className: `fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass-card border-b border-border py-3" : "py-5"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#home",
					className: "flex min-w-0 items-center gap-2 group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-display text-lg font-bold shadow-glow",
						children: "M"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-base sm:text-lg leading-tight",
							children: "Mill Pond"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] uppercase tracking-[0.18em] text-muted-foreground -mt-0.5",
							children: "Tap & Grill"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden lg:flex items-center gap-7",
					children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						className: "text-sm text-cream/80 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full",
						children: l.label
					}, l.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "tel:+15192020677",
						className: "btn-amber px-4 py-2 rounded-full text-sm inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call Now"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "lg:hidden grid place-items-center h-10 w-10 rounded-md btn-ghost-warm",
					onClick: () => setOpen((o) => !o),
					"aria-label": "Menu",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				height: 0
			},
			animate: {
				opacity: 1,
				height: "auto"
			},
			exit: {
				opacity: 0,
				height: 0
			},
			className: "lg:hidden overflow-hidden border-t border-border mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 py-4 flex flex-col gap-3 bg-card/90 backdrop-blur-xl",
				children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: l.href,
					onClick: () => setOpen(false),
					className: "text-base text-cream/90 py-1.5",
					children: l.label
				}, l.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "tel:+15192020677",
					className: "btn-amber px-4 py-2.5 rounded-full text-sm inline-flex items-center justify-center gap-2 mt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " +1 519-202-0677"]
				})]
			})
		}) })]
	});
}
var variants = {
	up: {
		hidden: {
			opacity: 0,
			y: 40
		},
		show: {
			opacity: 1,
			y: 0
		}
	},
	left: {
		hidden: {
			opacity: 0,
			x: -40
		},
		show: {
			opacity: 1,
			x: 0
		}
	},
	right: {
		hidden: {
			opacity: 0,
			x: 40
		},
		show: {
			opacity: 1,
			x: 0
		}
	},
	scale: {
		hidden: {
			opacity: 0,
			scale: .92
		},
		show: {
			opacity: 1,
			scale: 1
		}
	}
};
function Reveal({ children, delay = 0, direction = "up", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		variants: variants[direction],
		initial: "hidden",
		whileInView: "show",
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .7,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className,
		children
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "relative border-t border-border bg-card/40 noise-overlay",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 py-16 grid gap-12 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-display text-xl font-bold shadow-glow",
								children: "M"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xl",
								children: "Mill Pond Tap & Grill"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs uppercase tracking-[0.2em] text-primary",
								children: "Good Food. Cold Beer. Great Times."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-md text-sm leading-relaxed",
							children: "Your local Dorchester spot for wings, fish & chips, cold drinks, live music, sports nights, and family-friendly dining."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3 mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								"aria-label": "Instagram",
								className: "grid h-10 w-10 place-items-center rounded-full btn-ghost-warm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								"aria-label": "Facebook",
								className: "grid h-10 w-10 place-items-center rounded-full btn-ghost-warm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-4 w-4" })
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: .1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-lg mb-4",
						children: "Visit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-3 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 shrink-0 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"2008 Dorchester Rd",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Dorchester, ON N0L 1G2"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 shrink-0 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+15192020677",
									className: "hover:text-primary",
									children: "+1 519-202-0677"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 shrink-0 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Open Daily",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Hours vary — call ahead"
								] })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: .2,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-lg mb-4",
							children: "Quick Links"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#menu",
									className: "text-muted-foreground hover:text-primary",
									children: "Menu"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contact",
									className: "text-muted-foreground hover:text-primary",
									children: "Reservations"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2",
									target: "_blank",
									rel: "noreferrer",
									className: "text-muted-foreground hover:text-primary",
									children: "Directions"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#specials",
									className: "text-muted-foreground hover:text-primary",
									children: "Specials"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+15192020677",
									className: "text-muted-foreground hover:text-primary",
									children: "Order Takeout"
								}) })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+15192020677",
							className: "btn-amber inline-flex items-center gap-2 px-5 py-2.5 rounded-full mt-6 animate-pulse-glow text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call to Reserve"]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Mill Pond Tap & Grill. All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dorchester, Ontario · Canada" })]
			})
		})]
	});
}
var hero_pub_default = "/assets/hero-pub-A0CJ50yD.jpg";
function Hero() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
	const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
	const fade = useTransform(scrollYProgress, [0, .8], [1, 0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		ref,
		className: "relative min-h-screen flex items-center overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: {
					scale,
					y
				},
				className: "absolute inset-0 z-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_pub_default,
						alt: "Cozy pub interior at Mill Pond Tap & Grill with warm amber lighting and cold beer on the bar",
						className: "h-full w-full object-cover",
						width: 1920,
						height: 1280
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0",
						style: { background: "radial-gradient(circle at 50% 40%, transparent, oklch(0.14 0.02 50 / 0.7))" }
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { opacity: fade },
				className: "relative z-10 mx-auto max-w-7xl px-5 pt-32 pb-20 w-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: 1,
							delay: .2
						},
						className: "inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary mb-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-primary animate-pulse" }), "Dorchester · Ontario"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
						initial: {
							opacity: 0,
							y: 60
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: 1,
							delay: .35,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "font-display text-5xl sm:text-7xl lg:text-8xl leading-[1.02] text-balance max-w-4xl",
						children: [
							"Good Food. ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-amber",
								children: "Cold Beer."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Great Times."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 40
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: 1,
							delay: .6
						},
						className: "mt-7 max-w-xl text-base sm:text-lg text-cream/80 leading-relaxed",
						children: "Your local Dorchester spot for wings, fish & chips, cold drinks, live music, sports, and family-friendly dining."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 30
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .8,
							delay: .85
						},
						className: "mt-10 flex flex-wrap gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#menu",
							className: "btn-amber px-7 py-3.5 rounded-full inline-flex items-center gap-2 animate-pulse-glow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "h-4 w-4" }), " View Menu"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2",
							target: "_blank",
							rel: "noreferrer",
							className: "btn-ghost-warm px-7 py-3.5 rounded-full inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), " Get Directions"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: {
					delay: 1.6,
					duration: 1
				},
				className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-cream/60",
					children: ["Scroll", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						animate: { y: [
							0,
							8,
							0
						] },
						transition: {
							duration: 1.8,
							repeat: Infinity
						},
						className: "h-10 w-px bg-gradient-to-b from-primary to-transparent"
					})]
				})
			})
		]
	});
}
var items$1 = [
	{
		icon: MapPin,
		label: "Dorchester, ON"
	},
	{
		icon: Utensils,
		label: "Dine-In · Takeout"
	},
	{
		icon: Music,
		label: "Live Music"
	},
	{
		icon: Tv,
		label: "Sports Nights"
	},
	{
		icon: Users,
		label: "Family Friendly"
	},
	{
		icon: Phone,
		label: "+1 519-202-0677",
		href: "tel:+15192020677"
	}
];
function QuickInfo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-10 border-y border-border bg-card/30 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6",
			children: items$1.map((it, i) => {
				const Icon = it.icon;
				const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: {
						delay: i * .07,
						duration: .5
					},
					className: "flex items-center gap-3 group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-cream/90 min-w-0 truncate",
						children: it.label
					})]
				});
				return it.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: it.href,
					children: inner
				}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: inner }, i);
			})
		})
	});
}
var food_beer_default = "/assets/food-beer-BP2otgob.jpg";
var atmos_patio_default = "/assets/atmos-patio-DVUi2b4P.jpg";
var atmos_dining_default = "/assets/atmos-dining-BxyC7-_d.jpg";
var food_wings_default = "/assets/food-wings-BWcA7fLk.jpg";
function About() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
	const y2 = useTransform(scrollYProgress, [0, 1], [-30, 60]);
	const y3 = useTransform(scrollYProgress, [0, 1], [60, -60]);
	const y4 = useTransform(scrollYProgress, [0, 1], [-50, 30]);
	const cards = [
		{
			src: food_wings_default,
			label: "Hot Food",
			y: y1
		},
		{
			src: food_beer_default,
			label: "Cold Beer",
			y: y2
		},
		{
			src: atmos_patio_default,
			label: "Patio",
			y: y3
		},
		{
			src: atmos_dining_default,
			label: "Family Feel",
			y: y4
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		ref,
		className: "relative py-28 lg:py-40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					direction: "left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-[0.3em] text-primary",
						children: "Our Story"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 leading-tight text-balance",
						children: [
							"A Local Spot ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"With a ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-amber",
								children: "Family Feel"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					direction: "left",
					delay: .15,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-7 text-lg text-muted-foreground leading-relaxed",
						children: "Mill Pond Tap & Grill is a cozy, casual bar and grill in Dorchester where locals gather for hot food, cold beer, friendly service, sports, live music, and relaxed nights out."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					direction: "left",
					delay: .3,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid grid-cols-3 gap-4 max-w-md",
						children: [
							{
								n: "10+",
								l: "Years Local"
							},
							{
								n: "100%",
								l: "Hometown"
							},
							{
								n: "7",
								l: "Days a Week"
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass-card rounded-2xl p-4 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-3xl text-primary",
								children: s.n
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs uppercase tracking-wider text-muted-foreground mt-1",
								children: s.l
							})]
						}, s.l))
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative grid grid-cols-2 gap-4 sm:gap-6",
				children: cards.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					style: { y: c.y },
					className: `relative overflow-hidden rounded-3xl shadow-card group ${i % 2 === 0 ? "mt-12" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: c.src,
							alt: c.label,
							loading: "lazy",
							className: "aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-4 left-4 right-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xl text-cream",
								children: c.label
							})
						})
					]
				}, c.label))
			})]
		})
	});
}
var food_fish_default = "/assets/food-fish-D6yB5FR0.jpg";
var food_philly_default = "/assets/food-philly-dasco-VO.jpg";
var items = [
	{
		name: "Wings",
		desc: "Crispy, saucy, your way.",
		img: food_wings_default
	},
	{
		name: "Fish & Chips",
		desc: "Golden battered classic.",
		img: food_fish_default
	},
	{
		name: "Philly Cheesesteak",
		desc: "Loaded & melty.",
		img: food_philly_default
	},
	{
		name: "Fajita Wrap",
		desc: "Sizzling pepper goodness.",
		img: food_philly_default
	},
	{
		name: "Poutine",
		desc: "Fries, curds, gravy. Done right.",
		img: "/assets/food-poutine-DIkqP5kI.jpg"
	},
	{
		name: "Sweet Potato Fries",
		desc: "Crispy with creamy dip.",
		img: "/assets/food-fries-DOdtKBbK.jpg"
	},
	{
		name: "Boneless Wings",
		desc: "All flavor, no fuss.",
		img: food_wings_default
	},
	{
		name: "Potato Skins",
		desc: "Bacon, cheese, sour cream.",
		img: "/assets/food-skins-C3f4YK7t.jpg"
	},
	{
		name: "Chicken Flatbread",
		desc: "Wood-fired & fresh.",
		img: "/assets/food-flatbread-BW_Mc6Ea.jpg"
	},
	{
		name: "Cocktails & Beer",
		desc: "Always cold, always pouring.",
		img: food_beer_default
	}
];
function Favorites() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-28 lg:py-32 bg-card/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "text-center max-w-2xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-[0.3em] text-primary",
						children: "Crowd Pleasers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance",
						children: ["Local ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-amber",
							children: "Favorites"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-muted-foreground",
						children: "The dishes our regulars order again and again."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6",
				children: items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
					initial: {
						opacity: 0,
						y: 40
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-50px"
					},
					transition: {
						duration: .6,
						delay: i % 5 * .08,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					whileHover: { y: -8 },
					className: "group relative overflow-hidden rounded-2xl glass-card shadow-card cursor-pointer",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative aspect-square overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: it.img,
									alt: it.name,
									loading: "lazy",
									className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-115"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-12 w-1 rounded-full bg-cream/40 blur-md animate-steam" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-0 left-0 right-0 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg leading-tight",
								children: it.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-1 line-clamp-2",
								children: it.desc
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-2xl ring-0 ring-primary/0 group-hover:ring-2 group-hover:ring-primary/40 transition-all pointer-events-none" })
					]
				}, it.name + i))
			})]
		})
	});
}
var tabs = [
	{
		id: "starters",
		label: "Starters",
		items: [
			{
				name: "Potato Skins",
				desc: "Loaded with bacon, cheddar & green onion.",
				price: "Ask in restaurant"
			},
			{
				name: "Nacho Mountain",
				desc: "House-fried tortillas, melted cheese, salsa.",
				price: "Ask in restaurant"
			},
			{
				name: "Mozzarella Sticks",
				desc: "Golden crisp, marinara dip.",
				price: "Ask in restaurant"
			},
			{
				name: "Chicken Flatbread",
				desc: "Herb chicken, mozza, fresh basil.",
				price: "Ask in restaurant"
			}
		]
	},
	{
		id: "wings",
		label: "Wings",
		items: [
			{
				name: "Classic Wings (1lb)",
				desc: "Choose your sauce. Crispy every time.",
				price: "Ask in restaurant"
			},
			{
				name: "Boneless Wings",
				desc: "All flavor. No bones to fight.",
				price: "Ask in restaurant"
			},
			{
				name: "Wing Combo",
				desc: "Wings + fries + drink.",
				price: "Ask in restaurant"
			},
			{
				name: "Wing Sauces",
				desc: "Hot · Honey Garlic · BBQ · Mill Pond House.",
				price: "Included"
			}
		]
	},
	{
		id: "classics",
		label: "Pub Classics",
		items: [
			{
				name: "Fish & Chips",
				desc: "Battered haddock, fries, slaw, tartar.",
				price: "Ask in restaurant"
			},
			{
				name: "Bacon Cheeseburger",
				desc: "Smash patty, aged cheddar, smoky bacon.",
				price: "Ask in restaurant"
			},
			{
				name: "Poutine",
				desc: "Fries, fresh cheese curds, hot gravy.",
				price: "Ask in restaurant"
			},
			{
				name: "Sweet Potato Fries",
				desc: "Side or share. Chipotle aioli.",
				price: "Ask in restaurant"
			}
		]
	},
	{
		id: "wraps",
		label: "Wraps & Sandwiches",
		items: [
			{
				name: "Philly Cheesesteak",
				desc: "Shaved beef, peppers, onions, melted cheese.",
				price: "Ask in restaurant"
			},
			{
				name: "Fajita Wrap",
				desc: "Grilled chicken, peppers, salsa.",
				price: "Ask in restaurant"
			},
			{
				name: "Crispy Chicken Wrap",
				desc: "Lettuce, tomato, ranch.",
				price: "Ask in restaurant"
			},
			{
				name: "Club Sandwich",
				desc: "Triple stack, fries on the side.",
				price: "Ask in restaurant"
			}
		]
	},
	{
		id: "drinks",
		label: "Drinks",
		items: [
			{
				name: "Cold Draft Beer",
				desc: "Local & domestic on tap.",
				price: "Ask in restaurant"
			},
			{
				name: "Bottled Beer",
				desc: "Wide selection, always cold.",
				price: "Ask in restaurant"
			},
			{
				name: "House Cocktails",
				desc: "Caesars, highballs, classics done right.",
				price: "Ask in restaurant"
			},
			{
				name: "Wine & Coolers",
				desc: "Reds, whites, seasonal pours.",
				price: "Ask in restaurant"
			}
		]
	},
	{
		id: "kids",
		label: "Kids Menu",
		items: [
			{
				name: "Mini Burger & Fries",
				desc: "Little hands, big smiles.",
				price: "Ask in restaurant"
			},
			{
				name: "Chicken Fingers",
				desc: "Crispy with dip & fries.",
				price: "Ask in restaurant"
			},
			{
				name: "Mac & Cheese",
				desc: "Creamy and golden.",
				price: "Ask in restaurant"
			},
			{
				name: "Kids Grilled Cheese",
				desc: "Comfort classic.",
				price: "Ask in restaurant"
			}
		]
	},
	{
		id: "desserts",
		label: "Desserts",
		items: [
			{
				name: "Brownie Sundae",
				desc: "Warm brownie, ice cream, hot fudge.",
				price: "Ask in restaurant"
			},
			{
				name: "Cheesecake",
				desc: "Rich, smooth, classic.",
				price: "Ask in restaurant"
			},
			{
				name: "Apple Crisp",
				desc: "Warm with vanilla ice cream.",
				price: "Ask in restaurant"
			}
		]
	}
];
function MenuTabs() {
	const [active, setActive] = (0, import_react.useState)(tabs[0].id);
	const current = tabs.find((t) => t.id === active);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "menu",
		className: "relative py-28 lg:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 -z-10",
			style: { background: "var(--gradient-radial-glow)" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "text-center max-w-2xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-[0.3em] text-primary",
						children: "Browse the Menu"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance",
						children: ["Made for ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-amber",
							children: "Sharing"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: .1,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 flex flex-wrap justify-center gap-2 sm:gap-3",
						children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActive(t.id),
							className: `px-4 sm:px-5 py-2.5 rounded-full text-sm transition-all ${active === t.id ? "btn-amber" : "btn-ghost-warm"}`,
							children: t.label
						}, t.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 max-w-4xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								y: -20
							},
							transition: {
								duration: .4,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "grid sm:grid-cols-2 gap-4",
							children: current.items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									x: -20
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: {
									delay: i * .07,
									duration: .45
								},
								className: "glass-card rounded-2xl p-5 hover:border-primary/40 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl",
										children: it.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-primary whitespace-nowrap",
										children: it.price
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: it.desc
								})]
							}, it.name))
						}, current.id)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center mt-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+15192020677",
							className: "btn-ghost-warm inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Download Menu PDF (Coming Soon)"]
						})
					})]
				})
			]
		})]
	});
}
var specials = [
	{
		icon: Drumstick,
		title: "Wing Night",
		body: "Our signature wings, your favourite sauce. Ask about today's deal."
	},
	{
		icon: Music,
		title: "Live Music",
		body: "Local artists, acoustic sets, weekend energy. Pull up a chair."
	},
	{
		icon: Tv,
		title: "Sports Nights",
		body: "All the games, all the screens. Cold beer in hand."
	},
	{
		icon: Sun,
		title: "Patio Season",
		body: "Sunny afternoons & string-lit evenings on the patio."
	},
	{
		icon: Beer,
		title: "Cold Beer Specials",
		body: "Rotating taps & domestic bottles. Always pouring."
	}
];
function Specials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "specials",
		className: "relative py-28 lg:py-32 bg-card/30 overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "text-center max-w-2xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs uppercase tracking-[0.3em] text-primary",
					children: "Don't Miss"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance",
					children: ["Weekly Specials & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-amber",
						children: "What's Happening"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 overflow-x-auto -mx-5 px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-5 min-w-max snap-x snap-mandatory",
					children: specials.map((s, i) => {
						const Icon = s.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 40
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: { once: true },
							transition: {
								delay: i * .1,
								duration: .6
							},
							whileHover: { y: -6 },
							className: "snap-start w-[280px] sm:w-[320px] shrink-0 glass-card rounded-3xl p-7 relative overflow-hidden group",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-glow relative",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl mt-5 relative",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground leading-relaxed relative",
									children: s.body
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6 text-xs uppercase tracking-[0.2em] text-primary relative",
									children: "Call for details →"
								})
							]
						}, s.title);
					})
				})
			})]
		})
	});
}
var imgs = [
	{
		src: "/assets/atmos-bar-vR5yfgdm.jpg",
		alt: "Pub bar with beer taps",
		span: "row-span-2"
	},
	{
		src: atmos_patio_default,
		alt: "Outdoor patio with string lights",
		span: ""
	},
	{
		src: "/assets/atmos-music-CvMtBskl.jpg",
		alt: "Live music at the pub",
		span: ""
	},
	{
		src: "/assets/atmos-dining2-CeonBCjO.jpg",
		alt: "Cozy dining area",
		span: ""
	},
	{
		src: "/assets/atmos-sports-BkRphrW8.jpg",
		alt: "Sports TV night at the bar",
		span: "row-span-2"
	},
	{
		src: atmos_dining_default,
		alt: "Friends dining together",
		span: ""
	}
];
function ParallaxImg({ src, alt, span }) {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		ref,
		initial: {
			opacity: 0,
			scale: .9
		},
		whileInView: {
			opacity: 1,
			scale: 1
		},
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .8,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className: `relative overflow-hidden rounded-3xl shadow-card group ${span}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
			style: { y },
			src,
			alt,
			loading: "lazy",
			className: "h-full w-full object-cover scale-110 transition-transform duration-1000 group-hover:scale-125"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" })]
	});
}
function Atmosphere() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "gallery",
		className: "relative py-28 lg:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "text-center max-w-2xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs uppercase tracking-[0.3em] text-primary",
					children: "The Vibe"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance",
					children: [
						"Come for the Food. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Stay for the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-amber",
							children: "Vibe."
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] sm:auto-rows-[260px] gap-4 sm:gap-6",
				children: imgs.map((im, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParallaxImg, { ...im }, i))
			})]
		})
	});
}
var reviews = [
	{
		theme: "Friendly Service",
		body: "Warm welcome the second you walk in. Staff treats you like family."
	},
	{
		theme: "Great Wings",
		body: "Crispy, saucy, hot — exactly how wings should be."
	},
	{
		theme: "Hidden Gem",
		body: "Tucked-away local spot. Better than half the bars in the city."
	},
	{
		theme: "Family Feel",
		body: "We bring the kids and never feel out of place. Everyone is happy."
	},
	{
		theme: "Fish & Chips",
		body: "Golden, flaky, generous portion. Tartar is the real deal."
	},
	{
		theme: "Good Atmosphere",
		body: "Cozy lighting, good music, ice-cold beer. Just feels right."
	}
];
function Reviews() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "reviews",
		className: "relative py-28 lg:py-32 bg-card/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "text-center max-w-2xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs uppercase tracking-[0.3em] text-primary",
					children: "Word of Mouth"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance",
					children: ["Loved by ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-amber",
						children: "Locals"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
				children: reviews.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.figure, {
					initial: {
						opacity: 0,
						y: 50
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-60px"
					},
					transition: {
						delay: i * .08,
						duration: .6
					},
					className: "glass-card rounded-3xl p-7 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "absolute top-5 right-5 h-8 w-8 text-primary/15" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1 mb-4",
							children: [...Array(5)].map((_, s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: {
									opacity: 0,
									scale: 0
								},
								whileInView: {
									opacity: 1,
									scale: 1
								},
								viewport: { once: true },
								transition: {
									delay: i * .08 + s * .07 + .2,
									type: "spring"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-primary text-primary" })
							}, s))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "text-cream/90 leading-relaxed",
							children: [
								"\"",
								r.body,
								"\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "mt-5 pt-5 border-t border-border flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-medium",
								children: "Guest Review"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: r.theme
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-9 w-9 rounded-full bg-gradient-to-br from-primary to-secondary grid place-items-center text-primary-foreground text-xs font-bold",
								children: "★"
							})]
						})
					]
				}, r.theme))
			})]
		})
	});
}
var schema = object({
	name: string().trim().min(1, "Name required").max(80),
	phone: string().trim().min(7, "Phone required").max(30),
	email: string().trim().email("Invalid email").max(120),
	date: string().min(1, "Date required"),
	time: string().min(1, "Time required"),
	guests: string().min(1).max(3),
	message: string().max(500).optional()
});
function Contact() {
	const [sent, setSent] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	function onSubmit(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const data = Object.fromEntries(fd.entries());
		const result = schema.safeParse(data);
		if (!result.success) {
			const errs = {};
			result.error.issues.forEach((i) => {
				errs[i.path[0]] = i.message;
			});
			setErrors(errs);
			return;
		}
		setErrors({});
		setSent(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "contact",
		className: "relative py-28 lg:py-32 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 -z-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 grid lg:grid-cols-5 gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				direction: "left",
				className: "lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-[0.3em] text-primary",
						children: "Reservations"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance leading-tight",
						children: [
							"Ready for ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-amber",
								children: "Good Food"
							}),
							" & Cold Drinks?"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-muted-foreground leading-relaxed",
						children: "Big group, date night, after-work pint — drop us a line or give us a call. We'll save you the best seat in the house."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+15192020677",
							className: "btn-amber inline-flex items-center gap-3 px-6 py-3.5 rounded-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " +1 519-202-0677"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2",
							target: "_blank",
							rel: "noreferrer",
							className: "btn-ghost-warm inline-flex items-center gap-3 px-6 py-3.5 rounded-full ml-0 sm:ml-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), " Get Directions"]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				direction: "right",
				delay: .15,
				className: "lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { duration: .7 },
					className: "glass-card rounded-3xl p-7 sm:p-10 relative overflow-hidden",
					children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .9
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						className: "py-12 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto h-16 w-16 rounded-full bg-primary/20 grid place-items-center mb-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-8 w-8 text-primary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl",
								children: "Reservation Sent!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground max-w-md mx-auto",
								children: "Thanks — we'll be in touch shortly to confirm. For urgent requests please call us directly."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSent(false),
								className: "btn-ghost-warm mt-6 px-5 py-2 rounded-full text-sm",
								children: "Send another"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit,
						className: "grid sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "name",
								label: "Name",
								error: errors.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "phone",
								label: "Phone",
								type: "tel",
								error: errors.phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "email",
								label: "Email",
								type: "email",
								error: errors.email,
								className: "sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "date",
								label: "Date",
								type: "date",
								error: errors.date
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "time",
								label: "Time",
								type: "time",
								error: errors.time
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "guests",
								label: "Guests",
								type: "number",
								defaultValue: "2",
								error: errors.guests,
								className: "sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
									children: "Message"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									name: "message",
									rows: 3,
									className: "mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream focus:outline-none focus:ring-2 focus:ring-primary/60 transition resize-none",
									placeholder: "Birthday, allergies, special request..."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "btn-amber sm:col-span-2 px-6 py-4 rounded-full inline-flex items-center justify-center gap-2 mt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Submit Reservation Request"]
							})
						]
					})
				})
			})]
		})]
	});
}
function Field({ name, label, type = "text", error, className = "", defaultValue }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				name,
				type,
				defaultValue,
				className: "mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream focus:outline-none focus:ring-2 focus:ring-primary/60 transition"
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-destructive",
				children: error
			})
		]
	});
}
function Location() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-28 lg:py-32 bg-card/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "text-center max-w-2xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-[0.3em] text-primary",
						children: "Find Us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance",
						children: ["Find Us in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-amber",
							children: "Dorchester"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-muted-foreground",
						children: "Easy spot for lunch, dinner, drinks, and group nights."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-14 grid lg:grid-cols-3 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						scale: .95
					},
					whileInView: {
						opacity: 1,
						scale: 1
					},
					viewport: { once: true },
					transition: { duration: .8 },
					className: "lg:col-span-2 overflow-hidden rounded-3xl glass-card shadow-card aspect-[16/10] relative",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
						title: "Mill Pond Tap & Grill location map",
						src: "https://www.google.com/maps?q=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2&output=embed",
						className: "h-full w-full border-0 grayscale-[20%] contrast-110",
						loading: "lazy",
						referrerPolicy: "no-referrer-when-downgrade"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4",
					children: [[
						{
							icon: MapPin,
							title: "Address",
							body: "2008 Dorchester Rd, Dorchester, ON N0L 1G2"
						},
						{
							icon: Car,
							title: "Free Parking",
							body: "Plenty of space — pull right in."
						},
						{
							icon: Clock,
							title: "Drop In",
							body: "Lunch, dinner, drinks, late nights."
						}
					].map((item, i) => {
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								x: 30
							},
							whileInView: {
								opacity: 1,
								x: 0
							},
							viewport: { once: true },
							transition: {
								delay: i * .1,
								duration: .5
							},
							className: "glass-card rounded-2xl p-6 flex gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-lg",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mt-1",
								children: item.body
							})] })]
						}, item.title);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2",
						target: "_blank",
						rel: "noreferrer",
						className: "btn-amber inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), " Open in Google Maps"]
					})]
				})]
			})]
		})
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground overflow-x-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickInfo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Favorites, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuTabs, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Specials, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atmosphere, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviews, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Location, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
