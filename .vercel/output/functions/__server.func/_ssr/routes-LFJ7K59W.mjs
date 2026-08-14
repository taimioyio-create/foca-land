import { i as __toESM } from "../_runtime.mjs";
import { r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { A as Brain, C as CircleQuestionMark, D as ChevronDown, E as ChevronLeft, M as ArrowRight, O as Check, S as Download, T as ChevronRight, _ as House, a as TrendingUp, b as Gauge, c as ShieldCheck, d as Plus, f as MessageCircle, g as Instagram, h as Linkedin, i as Twitter, j as BookMarked, k as ChartColumn, l as Settings, m as ListChecks, n as X, o as Star, p as Menu, r as User, s as Sparkles, t as Zap, u as Quote, v as Hexagon, w as CircleCheck, x as Flame, y as Github } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-LFJ7K59W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$12 = "/app/applet/src/components/landing/Nav.tsx";
var links = [
	{
		label: "Features",
		href: "#features"
	},
	{
		label: "Coaching",
		href: "#coaching"
	},
	{
		label: "Pricing",
		href: "#pricing"
	},
	{
		label: "Testimonials",
		href: "#testimonials"
	},
	{
		label: "FAQ",
		href: "#faq"
	}
];
function Nav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
		className: "sticky top-0 z-50 w-full border-b border-border bg-card/90 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
					href: "/",
					className: "flex items-center gap-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hexagon, {
						className: "size-5 fill-brand text-brand",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$12,
						lineNumber: 19,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-lg font-bold tracking-tight",
						children: "FOCA"
					}, void 0, false, {
						fileName: _jsxFileName$12,
						lineNumber: 20,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$12,
					lineNumber: 18,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
					className: "absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex",
					children: links.map((l) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: l.href,
						className: "text-sm font-medium text-foreground/80 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5",
						children: l.label
					}, l.label, false, {
						fileName: _jsxFileName$12,
						lineNumber: 25,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "hidden items-center gap-2 md:flex",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "https://Focaai.ai.studio",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "rounded-full bg-brand px-5 py-2 text-sm font-bold text-brand-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: "Start free trial"
					}, void 0, false, {
						fileName: _jsxFileName$12,
						lineNumber: 36,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 35,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					"aria-label": open ? "Close main navigation menu" : "Open main navigation menu",
					onClick: () => setOpen((v) => !v),
					className: "flex size-9 items-center justify-center rounded-full text-foreground hover:bg-secondary md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: open ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { className: "size-5" }, void 0, false, {
						fileName: _jsxFileName$12,
						lineNumber: 52,
						columnNumber: 19
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menu, { className: "size-5" }, void 0, false, {
						fileName: _jsxFileName$12,
						lineNumber: 52,
						columnNumber: 46
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 46,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$12,
			lineNumber: 17,
			columnNumber: 7
		}, this), open && /* @__PURE__ */ (void 0)("div", {
			className: "border-t border-border bg-card px-6 py-4 md:hidden",
			children: /* @__PURE__ */ (void 0)("nav", {
				className: "flex flex-col gap-3",
				children: [links.map((l) => /* @__PURE__ */ (void 0)("a", {
					href: l.href,
					onClick: () => setOpen(false),
					className: "text-sm font-medium text-foreground/80 hover:text-brand",
					children: l.label
				}, l.label, false, {
					fileName: _jsxFileName$12,
					lineNumber: 60,
					columnNumber: 15
				}, this)), /* @__PURE__ */ (void 0)("a", {
					href: "https://Focaai.ai.studio",
					target: "_blank",
					rel: "noopener noreferrer",
					onClick: () => setOpen(false),
					className: "mt-2 rounded-full bg-brand px-5 py-2.5 text-center text-sm font-bold text-brand-foreground",
					children: "Start free trial"
				}, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 69,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$12,
				lineNumber: 58,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$12,
			lineNumber: 57,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$12,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
var _jsxFileName$11 = "/app/applet/src/components/landing/DashboardMock.tsx";
var bars$1 = [
	{
		d: "S",
		h: 30
	},
	{
		d: "M",
		h: 55
	},
	{
		d: "T",
		h: 72
	},
	{
		d: "W",
		h: 45
	},
	{
		d: "T",
		h: 88
	},
	{
		d: "F",
		h: 22
	},
	{
		d: "S",
		h: 12
	}
];
function Stat({ icon, value, label, tone }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "rounded-2xl border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `flex size-7 items-center justify-center rounded-full ${tone}`,
				children: icon
			}, void 0, false, {
				fileName: _jsxFileName$11,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-3 text-2xl font-extrabold leading-none",
				children: value
			}, void 0, false, {
				fileName: _jsxFileName$11,
				lineNumber: 40,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: label
			}, void 0, false, {
				fileName: _jsxFileName$11,
				lineNumber: 41,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$11,
		lineNumber: 38,
		columnNumber: 5
	}, this);
}
function DashboardMock() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "panel overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("aside", {
				className: "hidden w-40 shrink-0 flex-col justify-between bg-brand-tint p-4 sm:flex",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mb-5 flex size-7 items-center justify-center rounded-lg bg-brand/10 text-brand",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Gauge, { className: "size-4" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 56,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 55,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(House, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 58,
								columnNumber: 29
							}, this),
							label: "Home",
							active: true
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 58,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListChecks, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 59,
								columnNumber: 29
							}, this),
							label: "Tasks"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 59,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 60,
								columnNumber: 29
							}, this),
							label: "Coach"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 60,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flame, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 61,
								columnNumber: 29
							}, this),
							label: "Streak"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 61,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChartColumn, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 62,
								columnNumber: 29
							}, this),
							label: "Progress"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 62,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 63,
								columnNumber: 29
							}, this),
							label: "Profile"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 63,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 54,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-1 pt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Settings, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 66,
								columnNumber: 29
							}, this),
							label: "Settings"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 66,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SideItem, {
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleQuestionMark, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 67,
								columnNumber: 29
							}, this),
							label: "FAQ"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 67,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-2 flex items-center gap-2 rounded-lg bg-brand/10 px-2 py-2 text-[11px] font-semibold text-brand",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Zap, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 69,
								columnNumber: 15
							}, this), " Upgrade to Pro"]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 68,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 65,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$11,
				lineNumber: 53,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "min-w-0 flex-1 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-lg font-bold",
							children: "Hi Salman 👋"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 77,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "rounded-full bg-brand-soft px-2.5 py-1 text-[10px] font-bold text-brand",
								children: "25 XP"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 79,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "size-7 rounded-full bg-gradient-to-br from-brand to-brand/50" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 82,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 78,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$11,
						lineNumber: 76,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-[1.15fr_1.6fr]",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl bg-brand p-5 text-center text-brand-foreground shadow-float",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mx-auto flex size-8 items-center justify-center rounded-full bg-brand-foreground/20",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "size-4" }, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 89,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 88,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 text-sm font-bold",
									children: "No focus task"
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 91,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-[11px] opacity-80",
									children: "Create a task to get started."
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 92,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 flex items-center justify-center gap-1 rounded-xl bg-card px-3 py-2 text-xs font-semibold text-brand",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "size-3.5" }, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 94,
										columnNumber: 17
									}, this), " New Task"]
								}, void 0, true, {
									fileName: _jsxFileName$11,
									lineNumber: 93,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 87,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stat, {
									icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flame, { className: "size-4 text-warm" }, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 101,
										columnNumber: 25
									}, this),
									value: "1",
									label: "Day streak",
									tone: "bg-warm-soft"
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 100,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stat, {
									icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleCheck, { className: "size-4 text-success" }, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 107,
										columnNumber: 25
									}, this),
									value: "6",
									label: "Completed",
									tone: "bg-success/15"
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 106,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stat, {
									icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Gauge, { className: "size-4 text-brand" }, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 113,
										columnNumber: 25
									}, this),
									value: "0%",
									label: "Momentum",
									tone: "bg-brand-soft"
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 112,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 99,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-3 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex-1 rounded-xl bg-warm-soft px-3 py-2.5 text-center text-[11px] font-bold text-warm",
								children: "⚡ Emergency Relief"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 120,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex-1 rounded-xl bg-brand-soft px-3 py-2.5 text-center text-[11px] font-bold text-brand",
								children: "View Logs"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 123,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 119,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 98,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$11,
						lineNumber: 86,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground",
						children: "Today's progress & insights"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 130,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-[10px] font-bold uppercase tracking-widest text-muted-foreground",
								children: "Weekly focus momentum"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 136,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-4 flex h-24 items-end gap-3",
								children: bars$1.map((b, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex h-full flex-1 flex-col items-center justify-end gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "w-2 rounded-full bg-brand",
										style: { height: `${b.h}%` },
										"aria-hidden": true
									}, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 142,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[9px] text-muted-foreground",
										children: b.d
									}, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 147,
										columnNumber: 21
									}, this)]
								}, i, true, {
									fileName: _jsxFileName$11,
									lineNumber: 141,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 139,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 135,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border border-border p-4 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground",
								children: "Daily breakdown"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 154,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative mx-auto mt-3 size-24 rounded-full bg-brand-soft",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "absolute inset-[10px] flex flex-col items-center justify-center rounded-full bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-lg font-extrabold text-brand",
										children: "0%"
									}, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 159,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[9px] text-muted-foreground",
										children: "of daily goal"
									}, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 160,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$11,
									lineNumber: 158,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 157,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 153,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$11,
						lineNumber: 134,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$11,
				lineNumber: 75,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$11,
			lineNumber: 51,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$11,
		lineNumber: 50,
		columnNumber: 5
	}, this);
}
function SideItem({ icon, label, active }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-semibold ${active ? "bg-brand-soft text-brand" : "text-muted-foreground"}`,
		children: [icon, label]
	}, void 0, true, {
		fileName: _jsxFileName$11,
		lineNumber: 181,
		columnNumber: 5
	}, this);
}
var _jsxFileName$10 = "/app/applet/src/components/landing/PhoneMock.tsx";
var tabs = [
	{
		i: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(House, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 4,
			columnNumber: 8
		}, void 0),
		l: "Home",
		a: true
	},
	{
		i: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListChecks, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 5,
			columnNumber: 8
		}, void 0),
		l: "Tasks"
	},
	{
		i: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 6,
			columnNumber: 8
		}, void 0),
		l: "Coach"
	},
	{
		i: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flame, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 7,
			columnNumber: 8
		}, void 0),
		l: "Streak"
	},
	{
		i: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 8,
			columnNumber: 8
		}, void 0),
		l: "Profile"
	}
];
var bars = [
	30,
	55,
	72,
	45,
	88,
	40,
	60
];
function PhoneMock({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `phone-float mx-auto w-[280px] ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative rounded-[3rem] border-[3px] border-black/10 bg-foreground p-[10px] shadow-float",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -left-[3px] top-28 h-12 w-[3px] rounded-full bg-foreground/60" }, void 0, false, {
					fileName: _jsxFileName$10,
					lineNumber: 19,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -right-[3px] top-32 h-16 w-[3px] rounded-full bg-foreground/60" }, void 0, false, {
					fileName: _jsxFileName$10,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative overflow-hidden rounded-[2.5rem] bg-brand-tint",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 24,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between px-5 pb-1 pt-3 text-[9px] font-bold text-foreground/70",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "9:41" }, void 0, false, {
								fileName: _jsxFileName$10,
								lineNumber: 28,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "tracking-tighter",
								children: "▮▮▮ ▮"
							}, void 0, false, {
								fileName: _jsxFileName$10,
								lineNumber: 29,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 27,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "px-4 pb-3 pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "phone-in flex items-center justify-between",
									style: { animationDelay: "0.05s" },
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[9px] font-semibold uppercase tracking-wider text-muted-foreground",
										children: "Good morning"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 35,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-sm font-extrabold",
										children: "Hi Salman 👋"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 38,
										columnNumber: 17
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 34,
										columnNumber: 15
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold text-brand",
											children: "25 XP"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 41,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "size-6 rounded-full bg-gradient-to-br from-brand to-warm" }, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 44,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 40,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 33,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "phone-in mt-3 rounded-2xl bg-brand p-4 text-center text-brand-foreground shadow-float",
									style: { animationDelay: "0.18s" },
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mx-auto flex size-8 items-center justify-center rounded-full bg-brand-foreground/20",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flame, { className: "size-4 animate-pulse-soft" }, void 0, false, {
												fileName: _jsxFileName$10,
												lineNumber: 54,
												columnNumber: 17
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 53,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-2 text-[11px] font-bold",
											children: "Today's focus task"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 56,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-[10px] opacity-80",
											children: "Write 1 page — 15 min sprint"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 57,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-3 inline-flex items-center gap-1 rounded-xl bg-card px-3 py-1.5 text-[10px] font-bold text-brand",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "size-3" }, void 0, false, {
												fileName: _jsxFileName$10,
												lineNumber: 59,
												columnNumber: 17
											}, this), " Start now"]
										}, void 0, true, {
											fileName: _jsxFileName$10,
											lineNumber: 58,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 49,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-3 grid grid-cols-3 gap-2 text-center",
									children: [
										{
											v: "7",
											l: "Streak",
											c: "text-warm",
											bg: "bg-warm-soft"
										},
										{
											v: "6",
											l: "Done",
											c: "text-success",
											bg: "bg-success/15"
										},
										{
											v: "72%",
											l: "Momentum",
											c: "text-brand",
											bg: "bg-brand-soft"
										}
									].map((s, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: `phone-in rounded-xl ${s.bg} py-2`,
										style: { animationDelay: `${.3 + i * .08}s` },
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: `text-sm font-extrabold ${s.c}`,
											children: s.v
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 75,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-[7px] font-bold uppercase tracking-wide text-muted-foreground",
											children: s.l
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 76,
											columnNumber: 19
										}, this)]
									}, s.l, true, {
										fileName: _jsxFileName$10,
										lineNumber: 70,
										columnNumber: 17
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 64,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "phone-in mt-3 rounded-2xl border border-border bg-card p-3",
									style: { animationDelay: "0.55s" },
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[8px] font-bold uppercase tracking-widest text-muted-foreground",
										children: "This week"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 88,
										columnNumber: 15
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-2 flex h-14 items-end gap-1.5",
										children: bars.map((h, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "bar-grow flex-1 rounded-full bg-brand",
											style: {
												height: `${h}%`,
												animationDelay: `${.6 + i * .07}s`
											},
											"aria-hidden": true
										}, i, false, {
											fileName: _jsxFileName$10,
											lineNumber: 93,
											columnNumber: 19
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 91,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 84,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 32,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between border-t border-border bg-card px-4 pb-4 pt-2",
							children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: `flex flex-col items-center gap-1 ${t.a ? "text-brand" : "text-muted-foreground"}`,
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: `flex size-7 items-center justify-center rounded-full ${t.a ? "bg-brand text-brand-foreground" : ""}`,
									children: t.i
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 111,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-[7px] font-bold uppercase",
									children: t.l
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 116,
									columnNumber: 17
								}, this)]
							}, t.l, true, {
								fileName: _jsxFileName$10,
								lineNumber: 107,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 105,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 22,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$10,
			lineNumber: 17,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$10,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
var _jsxFileName$9 = "/app/applet/src/components/landing/Hero.tsx";
var avatarUrls = [
	"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
	"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
	"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
	"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
	"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
];
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "hero-surface pb-16 pt-8 sm:pb-20 sm:pt-12",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "text-center lg:text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/80 px-3.5 py-1.5 text-xs font-semibold text-brand",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, {
							className: "size-3.5",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 19,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Built for ADHD & Executive Dysfunction" }, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 20,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 18,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
						className: "mt-4 text-3xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl",
						children: [
							"Stuck in task paralysis?",
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("br", {}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 25,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-gradient-brand",
								children: "Close the “I know what to do but can't start” gap."
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 26,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 23,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-4 text-base text-foreground/80 sm:text-lg",
						children: "FOCA is the AI coach that breaks overwhelming projects into tiny, friction-free micro-steps — helping your brain build momentum without the guilt or spiral."
					}, void 0, false, {
						fileName: _jsxFileName$9,
						lineNumber: 31,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "https://Focaai.ai.studio",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 text-base font-bold text-brand-foreground shadow-float transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: ["Start 3-day free trial ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, {
									className: "size-4",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 42,
									columnNumber: 38
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 36,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "#coaching",
								className: "hidden sm:inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-6 py-4 text-base font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: "See how it works"
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 45,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "https://rffsqtehwbcadnzrrvon.supabase.co/storage/v1/object/public/releases/app-release.apk",
								target: "_blank",
								rel: "noopener noreferrer",
								download: "app-release.apk",
								className: "inline-flex sm:hidden items-center justify-center gap-2 rounded-2xl border border-border bg-card px-6 py-4 text-base font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, {
									className: "size-4",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 59,
									columnNumber: 15
								}, this), "Download Now"]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 52,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 35,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-2.5 text-xs text-foreground/70 sm:text-left text-center",
						children: "3 days free • No credit card required • Cancel anytime"
					}, void 0, false, {
						fileName: _jsxFileName$9,
						lineNumber: 64,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-6 flex items-center justify-center gap-4 lg:justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex -space-x-2.5",
							children: avatarUrls.map((url, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: url,
								alt: `User avatar ${i + 1}`,
								referrerPolicy: "no-referrer",
								className: "size-9 rounded-full border-2 border-card object-cover shadow-xs"
							}, i, false, {
								fileName: _jsxFileName$9,
								lineNumber: 71,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 69,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "text-left",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center gap-1",
								"aria-label": "5 out of 5 star rating",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-sm text-star",
									"aria-hidden": "true",
									children: "★★★★★"
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 82,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xs font-bold text-foreground",
									children: "4.9/5"
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 83,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 81,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-medium text-foreground/70",
								children: "Trusted by 2,000+ ADHDers & students"
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 85,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 80,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 68,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$9,
				lineNumber: 17,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PhoneMock, { className: "lg:hidden" }, void 0, false, {
					fileName: _jsxFileName$9,
					lineNumber: 94,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "hidden lg:block",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DashboardMock, {}, void 0, false, {
						fileName: _jsxFileName$9,
						lineNumber: 96,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute -bottom-20 -right-6 hidden scale-[0.72] origin-bottom-right xl:block",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PhoneMock, {}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 98,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$9,
						lineNumber: 97,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$9,
					lineNumber: 95,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$9,
				lineNumber: 93,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$9,
			lineNumber: 16,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$9,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
var _jsxFileName$8 = "/app/applet/src/components/landing/Journey.tsx";
var steps = [
	{
		img: "/step-1.jpg",
		fallback: "https://images.unsplash.com/photo-1584447141399-be2999e298c4?auto=format&fit=crop&w=640&q=80",
		label: "Too much to do"
	},
	{
		img: "/step-2.jpg",
		fallback: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=640&q=80",
		label: "Don't know where to start"
	},
	{
		img: "/step-3.jpg",
		fallback: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=640&q=80",
		label: "Take one small step"
	},
	{
		img: "/step-4.jpg",
		fallback: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=640&q=80",
		label: "Feel the progress",
		done: true
	}
];
function Journey() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "journey",
		className: "bg-card py-16 border-b border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
				className: "text-center text-2xl font-extrabold text-foreground sm:text-3xl",
				children: "From stuck in paralysis to quiet momentum"
			}, void 0, false, {
				fileName: _jsxFileName$8,
				lineNumber: 31,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative flex flex-col items-center",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative w-full max-w-[280px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "overflow-hidden rounded-3xl border-2 border-border bg-brand-tint shadow-md transition-all duration-300 hover:scale-[1.03] hover:shadow-float",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: s.img,
									alt: s.label,
									loading: "eager",
									width: 640,
									height: 640,
									onError: (e) => {
										if (s.fallback && e.currentTarget.src !== s.fallback) e.currentTarget.src = s.fallback;
									},
									referrerPolicy: "no-referrer",
									className: "aspect-square w-full object-cover sm:h-[240px] lg:h-[250px]"
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 39,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 38,
								columnNumber: 17
							}, this),
							s.done ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "absolute -right-2.5 -top-2.5 flex size-9 items-center justify-center rounded-full bg-success text-card shadow-md",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, {
									className: "size-5",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 57,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 56,
								columnNumber: 19
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "absolute -left-2.5 -top-2.5 flex size-7 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-brand-foreground shadow-sm",
								children: i + 1
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 60,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-4 text-center text-sm font-bold text-foreground sm:text-base",
								children: s.label
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 64,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 37,
						columnNumber: 15
					}, this)
				}, s.label, false, {
					fileName: _jsxFileName$8,
					lineNumber: 36,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$8,
				lineNumber: 34,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$8,
			lineNumber: 30,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$8,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
var _jsxFileName$7 = "/app/applet/src/components/landing/Benefits.tsx";
var items = [
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, { className: "size-5" }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 4,
			columnNumber: 11
		}, void 0),
		t: "Break tasks",
		s: "into small steps"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Brain, { className: "size-5" }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 5,
			columnNumber: 11
		}, void 0),
		t: "Reduce",
		s: "overwhelm"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BookMarked, { className: "size-5" }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 6,
			columnNumber: 11
		}, void 0),
		t: "Build habits",
		s: "that stick"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TrendingUp, { className: "size-5" }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 7,
			columnNumber: 11
		}, void 0),
		t: "Track progress",
		s: "visually"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Star, { className: "size-5" }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 8,
			columnNumber: 11
		}, void 0),
		t: "Celebrate",
		s: "every win"
	}
];
function Benefits() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "features",
		className: "bg-card pb-16 pt-4",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "rounded-3xl bg-brand-tint/80 border border-border/60 p-8",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "text-center text-xl font-extrabold text-foreground sm:text-2xl",
					children: "AI coaching that fits your brain's executive rhythm"
				}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 16,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-8 grid gap-6 sm:grid-cols-3 lg:grid-cols-5",
					children: items.map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-brand shadow-soft border border-border/40",
							children: i.icon
						}, void 0, false, {
							fileName: _jsxFileName$7,
							lineNumber: 22,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-sm leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "block font-bold text-foreground",
								children: i.t
							}, void 0, false, {
								fileName: _jsxFileName$7,
								lineNumber: 26,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-foreground/75 font-medium",
								children: i.s
							}, void 0, false, {
								fileName: _jsxFileName$7,
								lineNumber: 27,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$7,
							lineNumber: 25,
							columnNumber: 17
						}, this)]
					}, i.t, true, {
						fileName: _jsxFileName$7,
						lineNumber: 21,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 19,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$7,
				lineNumber: 15,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 14,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$7,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
var _jsxFileName$6 = "/app/applet/src/components/landing/Progress.tsx";
var focusAreas = [
	{
		l: "Study",
		v: 48
	},
	{
		l: "Work",
		v: 30
	},
	{
		l: "Health",
		v: 12
	},
	{
		l: "Personal",
		v: 10
	}
];
function Progress() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "progress",
		className: "bg-card py-16 border-b border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
				className: "text-center text-2xl font-extrabold text-foreground sm:text-3xl",
				children: "Track visual progress without dopamine crashes"
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 14,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-10 grid gap-6 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "panel p-6 border-border/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm font-bold text-foreground",
								children: "Focus Score"
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 21,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 flex items-end gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-4xl font-extrabold text-brand",
									children: "72%"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 23,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "pb-1 text-xs font-bold text-foreground/75",
									children: "Steady momentum!"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 24,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 22,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
									viewBox: "0 0 300 120",
									className: "h-32 w-full",
									role: "img",
									"aria-label": "Focus score trend chart showing upward progress",
									children: [
										[
											0,
											1,
											2,
											3,
											4
										].map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("line", {
											x1: "24",
											x2: "296",
											y1: 12 + i * 24,
											y2: 12 + i * 24,
											stroke: "var(--color-border)",
											strokeWidth: "1"
										}, i, false, {
											fileName: _jsxFileName$6,
											lineNumber: 31,
											columnNumber: 19
										}, this)),
										[
											"100",
											"75",
											"50",
											"25",
											"0"
										].map((t, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("text", {
											x: "0",
											y: 16 + i * 24,
											fontSize: "9",
											fill: "oklch(0.35 0.04 288)",
											children: t
										}, t, false, {
											fileName: _jsxFileName$6,
											lineNumber: 42,
											columnNumber: 19
										}, this)),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("polyline", {
											points: "40,92 82,84 124,88 166,60 208,66 250,40 288,26",
											fill: "none",
											stroke: "var(--color-brand)",
											strokeWidth: "2.5",
											strokeLinecap: "round"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 46,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("polygon", {
											points: "40,92 82,84 124,88 166,60 208,66 250,40 288,26 288,108 40,108",
											fill: "var(--color-brand)",
											opacity: "0.12"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 53,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
											cx: "288",
											cy: "26",
											r: "4",
											fill: "var(--color-brand)"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 58,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 29,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex justify-between pl-6 pr-1 text-[10px] font-bold text-foreground/70",
									children: [
										"S",
										"M",
										"T",
										"W",
										"T",
										"F",
										"S"
									].map((d, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: d }, i, false, {
										fileName: _jsxFileName$6,
										lineNumber: 62,
										columnNumber: 19
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 60,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 28,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 20,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "panel p-6 border-border/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-sm font-bold text-foreground",
									children: "Micro-Steps Completed"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 71,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "flex items-center gap-1 rounded-lg bg-secondary px-2 py-1 text-[10px] font-bold text-foreground/80",
									children: ["This Week ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, {
										className: "size-3",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 73,
										columnNumber: 27
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 72,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 70,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 flex items-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-4xl font-extrabold text-brand",
									children: "68%"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 77,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "pb-1 text-xs font-bold text-success",
									children: "+12% from last week"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 78,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 76,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-6 flex items-center gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "relative size-28 shrink-0 rounded-full",
									style: { background: "conic-gradient(var(--color-brand) 0 68%, var(--color-brand-soft) 68% 92%, oklch(0.9 0.03 20) 92% 100%)" },
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-[14px] rounded-full bg-card" }, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 88,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 81,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
									className: "space-y-2 text-xs font-semibold",
									children: [
										{
											l: "Completed",
											v: 17,
											c: "bg-brand"
										},
										{
											l: "In Progress",
											v: 6,
											c: "bg-brand-soft"
										},
										{
											l: "Paused",
											v: 2,
											c: "bg-destructive/60"
										}
									].map((r) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `size-2.5 rounded-full ${r.c}` }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 97,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "w-20 text-foreground/80",
												children: r.l
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 98,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-foreground font-bold",
												children: r.v
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 99,
												columnNumber: 21
											}, this)
										]
									}, r.l, true, {
										fileName: _jsxFileName$6,
										lineNumber: 96,
										columnNumber: 19
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 90,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 80,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 69,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "panel p-6 border-border/80",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-sm font-bold text-foreground",
							children: "Top Focus Categories"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 108,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
							className: "mt-6 space-y-5",
							children: focusAreas.map((f) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold text-foreground/80",
								children: f.l
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 112,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-2 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "h-2.5 flex-1 rounded-full bg-brand-soft",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "h-full rounded-full bg-brand",
										style: { width: `${f.v / 48 * 100}%` }
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 115,
										columnNumber: 23
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 114,
									columnNumber: 21
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "w-9 text-right text-xs font-bold text-foreground",
									children: [f.v, "%"]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 120,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 113,
								columnNumber: 19
							}, this)] }, f.l, true, {
								fileName: _jsxFileName$6,
								lineNumber: 111,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 109,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 107,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 18,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$6,
			lineNumber: 13,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$6,
		lineNumber: 12,
		columnNumber: 5
	}, this);
}
var _jsxFileName$5 = "/app/applet/src/components/landing/CoachSection.tsx";
var features = [
	{
		title: "Understands executive freeze",
		text: "FOCA detects when you're overwhelmed and simplifies the next move."
	},
	{
		title: "Zero-judgment guidance",
		text: "No lectures or guilt. Just bite-sized steps tuned to your energy."
	},
	{
		title: "Action over planning",
		text: "Every chat ends with one micro-action you can do in under 2 minutes."
	}
];
function CoachSection() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "coaching",
		className: "bg-brand-tint py-20 border-t border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-4xl px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1 text-xs font-bold text-brand shadow-xs",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, {
						className: "size-3.5",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 14,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "INTERACTIVE AI BODY DOUBLE" }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 15,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 13,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "mt-3 text-3xl font-extrabold text-foreground leading-tight sm:text-4xl",
					children: "Your personal focus partner when your brain feels stuck"
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 17,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mx-auto mt-4 max-w-xl text-sm text-foreground/80 sm:text-base",
					children: "Type or speak what's blocking you. FOCA cuts through the noise and gives you one clear micro-step in seconds."
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto mt-10 max-w-md rounded-3xl border border-border/80 bg-card p-6 text-left shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-3 border-b border-border/60 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "flex size-9 items-center justify-center rounded-full bg-brand text-brand-foreground",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, {
								className: "size-4",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 28,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 27,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-sm font-bold text-foreground",
							children: "FOCA Coach"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 31,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-[11px] text-foreground/70",
							children: "Online • Ready to unstick you"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 32,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 30,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 26,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-5 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-xs font-medium leading-relaxed text-brand-foreground",
							children: "I have 4 emails to write and a report due, but I've been staring at my phone for an hour."
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 37,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "max-w-[85%] rounded-2xl rounded-bl-md bg-secondary px-4 py-2.5 text-xs font-medium leading-relaxed text-foreground",
							children: "Let's freeze the report for now. For email #1: open a draft and type just the subject line. I'm right here with you."
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 40,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 36,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-10 grid gap-6 text-left sm:grid-cols-3",
					children: features.map((f) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "rounded-2xl border border-border/60 bg-card p-4 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-sm font-bold text-foreground",
							children: f.title
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 49,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-1.5 text-xs leading-relaxed text-foreground/75",
							children: f.text
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 50,
							columnNumber: 15
						}, this)]
					}, f.title, true, {
						fileName: _jsxFileName$5,
						lineNumber: 48,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 46,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-10",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "https://Focaai.ai.studio",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-7 py-4 text-sm font-bold text-brand-foreground shadow-float transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: ["Start 3-day free trial ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, {
							className: "size-4",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 62,
							columnNumber: 36
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 56,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 55,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$5,
			lineNumber: 12,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 11,
		columnNumber: 5
	}, this);
}
var _jsxFileName$4 = "/app/applet/src/components/landing/Pricing.tsx";
function Pricing() {
	const [isAnnual, setIsAnnual] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "pricing",
		className: "bg-card py-20 border-t border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, {
							className: "size-3.5",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 12,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "TRANSPARENT, RISK-FREE PRICING" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 13,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 11,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "mt-3 text-3xl font-extrabold text-foreground sm:text-4xl",
						children: "Start free. Upgrade when you feel the difference."
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 15,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mx-auto mt-3 max-w-xl text-sm text-foreground/75 sm:text-base",
						children: "Try full access to FOCA Pro for 3 days. No credit card required upfront."
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 18,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 flex items-center justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `text-sm font-semibold ${!isAnnual ? "text-foreground" : "text-foreground/60"}`,
								children: "Monthly"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 24,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								role: "switch",
								"aria-checked": isAnnual,
								"aria-label": "Toggle between monthly and annual billing",
								onClick: () => setIsAnnual(!isAnnual),
								className: "relative h-7 w-14 rounded-full bg-brand-soft p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: `size-5 rounded-full bg-brand transition-transform shadow-xs ${isAnnual ? "translate-x-7" : "translate-x-0"}` }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 35,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 27,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `flex items-center gap-1.5 text-sm font-semibold ${isAnnual ? "text-foreground" : "text-foreground/60"}`,
								children: ["Annual", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "rounded-full bg-success/20 px-2 py-0.5 text-[11px] font-bold text-success",
									children: "Save 30%"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 43,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 41,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 23,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 10,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch max-w-4xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "panel flex flex-col justify-between p-8 border-border bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-xs font-bold uppercase tracking-wider text-foreground/70",
								children: "Starter Experience"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 56,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "rounded-full bg-secondary px-3 py-1 text-xs font-bold text-foreground/80",
								children: "3-Day Trial"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 59,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 55,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "mt-3 text-2xl font-extrabold text-foreground",
							children: "Free Trial"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 63,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-xs leading-relaxed text-foreground/70",
							children: "Experience full executive function coaching with zero commitment."
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 64,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-6 flex items-baseline gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-4xl font-extrabold text-foreground",
								children: "$0"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 69,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-sm font-medium text-foreground/70",
								children: "/ first 3 days"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 70,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 68,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
							className: "mt-8 space-y-3.5 text-xs sm:text-sm font-medium text-foreground/85",
							children: [
								"3 days full access to FOCA AI Coach",
								"Unlimited Micro-Step breakdowns",
								"Context-switching recovery prompts",
								"Dopamine-safe visual habit tracking",
								"Zero credit card required to start"
							].map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, {
									className: "size-4 shrink-0 text-success mt-0.5",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 82,
									columnNumber: 21
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: item }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 83,
									columnNumber: 21
								}, this)]
							}, item, true, {
								fileName: _jsxFileName$4,
								lineNumber: 81,
								columnNumber: 19
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 73,
							columnNumber: 15
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 54,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "https://rffsqtehwbcadnzrrvon.supabase.co/storage/v1/object/public/releases/app-release.apk",
							target: "_blank",
							rel: "noopener noreferrer",
							download: "app-release.apk",
							className: "block w-full rounded-2xl border-2 border-brand bg-card py-3.5 text-center text-sm font-bold text-brand transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
							children: "Start free trial"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 90,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2.5 text-center text-[11px] text-foreground/60",
							children: "No payment info needed"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 99,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 89,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 53,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "panel relative flex flex-col justify-between p-8 border-2 border-brand bg-gradient-to-b from-brand-tint/80 to-card shadow-float",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "absolute -top-3.5 right-6 rounded-full bg-brand px-3.5 py-1 text-xs font-bold text-brand-foreground shadow-xs flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Zap, { className: "size-3 fill-current" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 108,
								columnNumber: 15
							}, this), " MOST POPULAR"]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 107,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-brand",
									children: "Full Focus Membership"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 113,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 112,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "mt-3 text-2xl font-extrabold text-foreground",
								children: "FOCA Pro"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 117,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-xs leading-relaxed text-foreground/70",
								children: "Your dedicated 24/7 AI coach for overcoming task paralysis and building lasting focus habits."
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 118,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-6 flex items-baseline gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-4xl font-extrabold text-brand",
									children: "$9.99"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 123,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-sm font-medium text-foreground/70",
									children: ["/ monthly ", isAnnual && "(billed annually at $119.88)"]
								}, void 0, true, {
									fileName: _jsxFileName$4,
									lineNumber: 126,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 122,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
								className: "mt-8 space-y-3.5 text-xs sm:text-sm font-medium text-foreground/85",
								children: [
									"Everything in Free Trial",
									"Priority AI Coach response speeds",
									"Voice & dictation task decomposition",
									"Custom ADHD coaching persona tuning",
									"Personalized weekly focus insights",
									"Guaranteed 1-click cancellation anytime"
								].map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, {
										className: "size-4 shrink-0 text-brand mt-0.5",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 141,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-semibold",
										children: item
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 142,
										columnNumber: 21
									}, this)]
								}, item, true, {
									fileName: _jsxFileName$4,
									lineNumber: 140,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 131,
								columnNumber: 15
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 111,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "https://Focaai.ai.studio",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "block w-full rounded-2xl bg-brand py-3.5 text-center text-sm font-bold text-brand-foreground shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: "Start 3-day free trial"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 149,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-foreground/70",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "size-3.5 text-success" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 158,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "100% money-back guarantee • Cancel anytime" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 159,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 157,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 148,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 106,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 51,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 9,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
var _jsxFileName$3 = "/app/applet/src/components/landing/Testimonials.tsx";
var testimonials = [
	{
		id: "sarah-m",
		name: "Sarah M.",
		role: "PhD Candidate in Neuroscience",
		shortTag: "PhD Dissertation",
		avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
		task: "Avoided writing dissertation chapter 2 for 3 weeks",
		quote: "I stared at a blank Google Doc in complete task paralysis. FOCA asked me to type just ONE sentence outline for section 2.1. Within 10 minutes, the executive freeze vanished and I wrote 4 pages.",
		rating: 5
	},
	{
		id: "marcus-k",
		name: "Marcus K.",
		role: "Senior Software Engineer",
		shortTag: "300+ Inbox Tickets",
		avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
		task: "Overwhelmed by 300+ unread backlog tickets",
		quote: "When my inbox hit 300+ items, my brain shut down and I wanted to close my laptop. FOCA asked 2 simple questions to extract 1 urgent ticket and guided me through it step-by-step. Zero guilt, total clarity.",
		rating: 5
	},
	{
		id: "elena-r",
		name: "Elena R.",
		role: "Freelance Brand Designer",
		shortTag: "Invoicing & Taxes",
		avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
		task: "Paralyzed by client invoice & tax filing backlog",
		quote: "Context-switching used to ruin my entire afternoon. FOCA acts like a gentle body double that holds my focus without nagging red notifications. I finished 6 weeks of bookkeeping in 40 minutes.",
		rating: 5
	},
	{
		id: "david-l",
		name: "Dr. David L.",
		role: "Medical Resident with ADHD",
		shortTag: "Medical Charting",
		avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
		task: "Stuck on medical chart documentation after 14h shifts",
		quote: "Most productivity apps assume your executive function is intact. FOCA meets me right in the middle of severe brain fog and breaks chart notes into micro-prompts I can actually execute.",
		rating: 5
	}
];
function Testimonials() {
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const [isPaused, setIsPaused] = (0, import_react.useState)(false);
	const touchStartX = (0, import_react.useRef)(null);
	const touchEndX = (0, import_react.useRef)(null);
	const nextTestimonial = (0, import_react.useCallback)(() => {
		setActiveIndex((prev) => (prev + 1) % testimonials.length);
	}, []);
	const prevTestimonial = (0, import_react.useCallback)(() => {
		setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
	}, []);
	(0, import_react.useEffect)(() => {
		if (isPaused) return;
		const interval = setInterval(nextTestimonial, 6e3);
		return () => clearInterval(interval);
	}, [isPaused, nextTestimonial]);
	const handleTouchStart = (e) => {
		setIsPaused(true);
		touchStartX.current = e.targetTouches[0].clientX;
	};
	const handleTouchMove = (e) => {
		touchEndX.current = e.targetTouches[0].clientX;
	};
	const handleTouchEnd = () => {
		if (!touchStartX.current || !touchEndX.current) return;
		const distance = touchStartX.current - touchEndX.current;
		if (distance > 40) nextTestimonial();
		else if (distance < -40) prevTestimonial();
		touchStartX.current = null;
		touchEndX.current = null;
		setIsPaused(false);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "testimonials",
		className: "bg-card py-16 sm:py-20",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "text-2xl font-extrabold text-foreground sm:text-4xl",
					children: "From frozen in place to real momentum"
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 108,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mx-auto mt-2 max-w-xl text-xs text-foreground/75 sm:text-base",
					children: "How people with ADHD and executive dysfunction broke through task paralysis with FOCA."
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 111,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 107,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative mt-8 sm:mt-12",
				onMouseEnter: () => setIsPaused(true),
				onMouseLeave: () => setIsPaused(false),
				onFocus: () => setIsPaused(true),
				onBlur: () => setIsPaused(false),
				onTouchStart: handleTouchStart,
				onTouchMove: handleTouchMove,
				onTouchEnd: handleTouchEnd,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between gap-2 sm:gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: prevTestimonial,
								"aria-label": "Show previous testimonial",
								className: "hidden sm:flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-brand shadow-soft transition-transform hover:scale-105 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronLeft, { className: "size-5" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 135,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 129,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "w-full grid gap-6 md:grid-cols-2",
								children: [testimonials[activeIndex], testimonials[(activeIndex + 1) % testimonials.length]].map((t, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
									className: `panel flex flex-col justify-between p-5 sm:p-6 transition-all duration-300 hover:shadow-float border-border/80 bg-card ${i === 1 ? "hidden md:flex" : "flex"}`,
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "flex items-center gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
													src: t.avatar,
													alt: `${t.name} photo`,
													referrerPolicy: "no-referrer",
													className: "size-11 sm:size-12 rounded-full border-2 border-brand/20 object-cover shadow-xs"
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 155,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
													className: "text-sm font-bold text-foreground",
													children: t.name
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 162,
													columnNumber: 27
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "text-[11px] sm:text-xs font-medium text-foreground/70",
													children: t.role
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 163,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName$3,
													lineNumber: 161,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$3,
												lineNumber: 154,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "flex items-center shrink-0",
												"aria-label": `${t.rating} out of 5 stars`,
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "text-xs sm:text-sm text-star",
													"aria-hidden": "true",
													children: "★★★★★"
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 167,
													columnNumber: 25
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 166,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 153,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-3.5 sm:mt-4 rounded-xl border border-brand/10 bg-brand-tint/60 px-3 py-1.5 text-xs font-semibold text-brand",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "font-bold text-foreground/80",
												children: "Stuck on: "
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 172,
												columnNumber: 23
											}, this), t.task]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 171,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-3.5 sm:mt-4 flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Quote, {
												className: "size-4 sm:size-5 shrink-0 fill-brand/20 text-brand",
												"aria-hidden": "true"
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 177,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-xs leading-relaxed text-foreground/85 sm:text-sm",
												children: [
													"“",
													t.quote,
													"”"
												]
											}, void 0, true, {
												fileName: _jsxFileName$3,
												lineNumber: 178,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 176,
											columnNumber: 21
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 152,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-5 sm:mt-6 flex items-center justify-between border-t border-border/60 pt-3.5 text-[11px] sm:text-xs font-medium text-foreground/70",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Verified FOCA User" }, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 185,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex items-center gap-1 text-brand font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, {
												className: "size-3",
												"aria-hidden": "true"
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 187,
												columnNumber: 23
											}, this), " Unstuck in <15 mins"]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 186,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 184,
										columnNumber: 19
									}, this)]
								}, `${t.id}-${i}`, true, {
									fileName: _jsxFileName$3,
									lineNumber: 146,
									columnNumber: 17
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 139,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: nextTestimonial,
								"aria-label": "Show next testimonial",
								className: "hidden sm:flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-brand shadow-soft transition-transform hover:scale-105 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronRight, { className: "size-5" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 201,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 195,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 127,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-6 flex items-center justify-between sm:hidden px-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: prevTestimonial,
								"aria-label": "Previous story",
								className: "flex items-center gap-1 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground shadow-xs active:bg-brand-soft focus-visible:outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronLeft, { className: "size-4 text-brand" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 213,
									columnNumber: 15
								}, this), " Prev"]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 207,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center gap-1.5",
								children: testimonials.map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: () => setActiveIndex(i),
									"aria-label": `Go to slide ${i + 1}`,
									className: `h-2 rounded-full transition-all ${i === activeIndex ? "w-6 bg-brand" : "w-2 bg-border"}`
								}, i, false, {
									fileName: _jsxFileName$3,
									lineNumber: 218,
									columnNumber: 17
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 216,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: nextTestimonial,
								"aria-label": "Next story",
								className: "flex items-center gap-1 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground shadow-xs active:bg-brand-soft focus-visible:outline-none",
								children: ["Next ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronRight, { className: "size-4 text-brand" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 238,
									columnNumber: 20
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 232,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 206,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "hidden sm:flex mt-8 justify-center gap-2",
						children: testimonials.map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							onClick: () => setActiveIndex(i),
							"aria-label": `Go to testimonial slide ${i + 1}`,
							className: `h-2.5 rounded-full transition-all ${i === activeIndex ? "w-8 bg-brand" : "w-2.5 bg-border hover:bg-brand-soft"}`
						}, i, false, {
							fileName: _jsxFileName$3,
							lineNumber: 245,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 243,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 117,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 106,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 105,
		columnNumber: 5
	}, this);
}
var _jsxFileName$2 = "/app/applet/src/components/landing/FAQ.tsx";
var faqs = [
	{
		question: "Is FOCA a substitute for ADHD therapy or medication?",
		answer: "No. FOCA is an executive-function support tool and AI coach designed specifically to help with daily task breakdown and momentum. It is meant to complement professional medical care, cognitive behavioral therapy (CBT), or coaching — never to replace medical diagnosis, prescriptions, or psychiatric treatment."
	},
	{
		question: "How does the 3-day free trial work?",
		answer: "You get 100% full access to all FOCA Pro coaching features for 3 full days. We do not require a credit card to start the trial, so you will never be hit with unexpected charges. At the end of 3 days, you can choose to upgrade to Pro ($6.99/mo billed annually or $9.99/mo monthly) or continue on the basic plan."
	},
	{
		question: "What platforms and devices does FOCA support?",
		answer: "FOCA runs seamlessly in any modern web browser on Mac, Windows, Chromebook, iOS, and Android. You can also save it as a Progressive Web App (PWA) directly to your iPhone or Android home screen for instant, 1-tap coaching when you're feeling stuck."
	},
	{
		question: "How is my personal data and chat privacy protected?",
		answer: "Your privacy is paramount. All your coaching conversations, tasks, and notes are encrypted in transit and at rest. We never sell your personal information or use your private entries to train public AI models."
	},
	{
		question: "Why does FOCA work better for ADHD brains than regular to-do apps?",
		answer: "Standard to-do apps present huge, static lists of tasks that trigger executive overload and guilt. FOCA actively interacts with you to shrink daunting projects into tiny, bite-sized micro-steps, offers gentle body-double prompts, and focuses on dopamine-safe momentum rather than streak pressure."
	}
];
function FAQ() {
	const [openIndex, setOpenIndex] = (0, import_react.useState)(0);
	const toggle = (index) => {
		setOpenIndex(openIndex === index ? null : index);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "faq",
		className: "bg-card py-20 border-t border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-4xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleQuestionMark, {
							className: "size-3.5",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 44,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "HONEST ANSWERS" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 45,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 43,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "mt-3 text-3xl font-extrabold text-foreground sm:text-4xl",
						children: "Frequently Asked Questions"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 47,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mx-auto mt-3 max-w-xl text-sm text-foreground/75 sm:text-base",
						children: "Everything you need to know about FOCA, privacy, and how it supports your brain."
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 50,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 42,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-12 space-y-4",
				children: faqs.map((faq, index) => {
					const isOpen = openIndex === index;
					const contentId = `faq-answer-${index}`;
					const headerId = `faq-header-${index}`;
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "panel border-border/80 transition-colors bg-card overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							id: headerId,
							type: "button",
							"aria-expanded": isOpen,
							"aria-controls": contentId,
							onClick: () => toggle(index),
							className: "flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: faq.question }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 75,
								columnNumber: 21
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, { className: `size-4 shrink-0 text-brand transition-transform duration-200 ${isOpen ? "rotate-180" : ""}` }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 76,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 67,
							columnNumber: 19
						}, this) }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 66,
							columnNumber: 17
						}, this), isOpen && /* @__PURE__ */ (void 0)("div", {
							id: contentId,
							role: "region",
							"aria-labelledby": headerId,
							className: "px-5 pb-5 text-xs sm:text-sm leading-relaxed text-foreground/80 border-t border-border/40 pt-3",
							children: faq.answer
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 84,
							columnNumber: 19
						}, this)]
					}, index, true, {
						fileName: _jsxFileName$2,
						lineNumber: 62,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 55,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 41,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 40,
		columnNumber: 5
	}, this);
}
var _jsxFileName$1 = "/app/applet/src/components/landing/Footer.tsx";
var productLinks = [
	{
		label: "Features",
		href: "#features"
	},
	{
		label: "Coaching",
		href: "#coaching"
	},
	{
		label: "Pricing",
		href: "#pricing"
	},
	{
		label: "Testimonials",
		href: "#testimonials"
	},
	{
		label: "FAQ",
		href: "#faq"
	}
];
var companyLinks = [
	{
		label: "About FOCA",
		href: "#coaching"
	},
	{
		label: "ADHD Principles",
		href: "#features"
	},
	{
		label: "Pricing",
		href: "#pricing"
	},
	{
		label: "Contact",
		href: "#faq"
	}
];
var resourceLinks = [
	{
		label: "FAQ & Help",
		href: "#faq"
	},
	{
		label: "Privacy Policy",
		href: "#faq"
	},
	{
		label: "Terms of Service",
		href: "#faq"
	}
];
var socials = [
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Instagram, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 25,
			columnNumber: 11
		}, void 0),
		label: "Instagram",
		href: "#"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Twitter, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 26,
			columnNumber: 11
		}, void 0),
		label: "Twitter",
		href: "#"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Linkedin, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 27,
			columnNumber: 11
		}, void 0),
		label: "LinkedIn",
		href: "#"
	},
	{
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Github, { className: "size-4" }, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 28,
			columnNumber: 11
		}, void 0),
		label: "GitHub",
		href: "#"
	}
];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
		className: "bg-card pb-8 pt-16 border-t border-border/80",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative overflow-hidden rounded-3xl bg-brand px-6 py-10 text-brand-foreground sm:px-10 sm:py-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-3xl" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 37,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute -bottom-10 -left-10 size-40 rounded-full bg-white/10 blur-3xl" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 38,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-2xl font-extrabold sm:text-3xl",
								children: "Ready to close the starting gap?"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 41,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 max-w-md text-sm text-brand-foreground/90",
								children: "Start your 3-day free trial today. No credit card required. Cancel anytime."
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 42,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 40,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "https://Focaai.ai.studio",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-bold text-brand shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: "Start 3-day free trial"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 46,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 39,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 36,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "lg:col-span-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hexagon, {
											className: "size-6 fill-brand text-brand",
											"aria-hidden": "true"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 61,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-xl font-extrabold tracking-tight text-foreground",
											children: "FOCA"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 62,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand",
											children: "ADHD AI Coach"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 63,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 60,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-4 max-w-xs text-sm leading-relaxed text-foreground/80",
									children: "Your ADHD-friendly AI coach for focus, clarity, and action. Break tasks into tiny micro-steps and build momentum without guilt."
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 67,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-6 flex items-center gap-3",
									children: socials.map((s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
										href: s.href,
										"aria-label": s.label,
										className: "flex size-9 items-center justify-center rounded-xl border border-border bg-card text-foreground/80 transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
										children: s.icon
									}, s.label, false, {
										fileName: _jsxFileName$1,
										lineNumber: 72,
										columnNumber: 17
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 70,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 59,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs font-bold uppercase tracking-wide text-foreground/70",
							children: "Product"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 85,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
							className: "mt-4 space-y-3",
							children: productLinks.map((l) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: l.href,
								className: "text-sm font-medium text-foreground/85 transition-colors hover:text-brand",
								children: l.label
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 89,
								columnNumber: 19
							}, this) }, l.label, false, {
								fileName: _jsxFileName$1,
								lineNumber: 88,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 86,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 84,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs font-bold uppercase tracking-wide text-foreground/70",
							children: "Company"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 98,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
							className: "mt-4 space-y-3",
							children: companyLinks.map((l) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: l.href,
								className: "text-sm font-medium text-foreground/85 transition-colors hover:text-brand",
								children: l.label
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 102,
								columnNumber: 19
							}, this) }, l.label, false, {
								fileName: _jsxFileName$1,
								lineNumber: 101,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 99,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 97,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs font-bold uppercase tracking-wide text-foreground/70",
							children: "Resources"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 111,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
							className: "mt-4 space-y-3",
							children: resourceLinks.map((l) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: l.href,
								className: "text-sm font-medium text-foreground/85 transition-colors hover:text-brand",
								children: l.label
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 115,
								columnNumber: 19
							}, this) }, l.label, false, {
								fileName: _jsxFileName$1,
								lineNumber: 114,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 112,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 110,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 58,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs sm:text-sm text-foreground/70 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" FOCA AI Coach. Designed for ADHD & executive dysfunction."
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 126,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "#faq",
								className: "transition-colors hover:text-brand",
								children: "Privacy Policy"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 128,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "#faq",
								className: "transition-colors hover:text-brand",
								children: "Terms of Service"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 129,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "#faq",
								className: "transition-colors hover:text-brand",
								children: "Data & Security"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 130,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 127,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 125,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 34,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 33,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/routes/index.tsx?tsr-split=component";
function Index() {
	(0, import_react.useEffect)(() => {
		const handleGlobalClick = (e) => {
			const target = e.target;
			if (!target) return;
			const clickable = target.closest("a, button");
			if (!clickable) return;
			const text = (clickable.textContent || "").trim().toLowerCase();
			if (text.includes("download now") || text === "download" || text.includes("download apk")) {
				e.preventDefault();
				const apkUrl = "https://rffsqtehwbcadnzrrvon.supabase.co/storage/v1/object/public/releases/app-release.apk";
				const link = document.createElement("a");
				link.href = apkUrl;
				link.target = "_blank";
				link.rel = "noopener noreferrer";
				link.setAttribute("download", "app-release.apk");
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			} else if (text.includes("try now") || text.includes("try now in browser")) {
				e.preventDefault();
				window.open("https://Focaai.ai.studio", "_blank", "noopener,noreferrer");
			}
		};
		document.addEventListener("click", handleGlobalClick, true);
		return () => document.removeEventListener("click", handleGlobalClick, true);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "min-h-screen bg-card text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Nav, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hero, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Journey, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 46,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Benefits, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Progress, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CoachSection, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pricing, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 50,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Testimonials, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FAQ, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 52,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 53,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 43,
		columnNumber: 10
	}, this);
}
//#endregion
export { Index as component };
