import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowRight, i as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { _ as SITE, b as TEAM, g as PageHero, p as PHILOSOPHY, v as SectionHeading } from "./site-layout-BzY4st1p.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-CgpyyTKZ.js
var import_jsx_runtime = require_jsx_runtime();
var STORY = [{
	index: "01",
	title: "Nova",
	body: "New. Curious about modern tools and ideas whether starting out or actively building."
}, {
	index: "02",
	title: "Gen",
	body: "Generation. Students, beginners, developers, designers, and creators growing together across Africa."
}];
var MISSION = [{
	title: "Mission",
	body: "Create an open space where African tech talent shares knowledge, discovers opportunities, and builds real projects together."
}, {
	title: "Vision",
	body: "A connected generation of African tech talent with access to the peers, mentors, and opportunities needed to make an impact."
}];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
			eyebrow: "About Nova Gen",
			title: "More Than a Community. A Place to Grow.",
			body: "Nova Gen brings together beginners, learners, and active builders at every stage. Everyone has something to offer, and everyone has something to learn.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: SITE.tallyUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
				children: ["Join Nova Gen", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/community",
				className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20",
				children: ["Explore Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "The Name",
					title: "Two Words, One Direction",
					intro: "A new generation of African learners and builders learning, collaborating, and shipping together."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-6 sm:grid-cols-2",
					children: STORY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-line bg-surface p-7 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-[0.12em] text-dim tabular-nums",
								children: item.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-display text-3xl font-bold text-[#098A36]",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-dim",
								children: item.body
							})
						]
					}, item.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line bg-forest text-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 lg:grid-cols-2",
					children: MISSION.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-white/12 bg-white/5 p-7 sm:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg leading-relaxed text-white/90",
							children: item.body
						})]
					}, item.title))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
					className: "mt-12 max-w-3xl font-display text-2xl leading-snug font-medium text-white sm:text-4xl",
					children: [
						"\"",
						PHILOSOPHY.quote,
						"\""
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Leadership & Moderation",
					title: "The Team Behind Nova Gen",
					intro: "Leads, managers, and moderators keeping the community welcoming and active."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
					children: TEAM.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex flex-col overflow-hidden rounded-xl border border-line bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "aspect-square w-full overflow-hidden border-b border-line bg-forest",
							children: member.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: member.image,
								alt: member.name,
								referrerPolicy: "no-referrer",
								className: "h-full w-full object-cover object-[center_18%]"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-full w-full flex-col items-center justify-center bg-[#0B331E] text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl font-bold text-primary",
									children: member.initials
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 text-[10px] font-semibold tracking-[0.14em] text-white/55 uppercase",
									children: member.badge
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-1 flex-col justify-between p-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-lg font-semibold text-foreground",
									children: member.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm font-semibold text-[#098A36]",
									children: member.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2.5 text-sm leading-relaxed text-dim",
									children: member.body
								})
							] })
						})]
					}, member.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16 sm:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Next Steps",
					title: "Built With the Community",
					intro: "See how the community groups work or explore the bi-weekly challenge."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/community",
						className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
						children: ["Explore Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/initiatives/bi-weekly-challenge",
						className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary",
						children: ["Bi-Weekly Challenge", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				})]
			})
		})
	] });
}
var SplitComponent = AboutPage;
//#endregion
export { SplitComponent as component };
