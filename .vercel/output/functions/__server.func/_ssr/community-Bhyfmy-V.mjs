import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowRight, i as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { _ as SITE, g as PageHero, h as PRINCIPLES, n as CHANNELS, p as PHILOSOPHY, v as SectionHeading } from "./site-layout-BzY4st1p.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/community-Bhyfmy-V.js
var import_jsx_runtime = require_jsx_runtime();
var PARTICIPATION_HABITS = [
	{
		index: "01",
		title: "Share early & ask questions",
		body: "Post rough drafts or beginner questions openly so peers can help."
	},
	{
		index: "02",
		title: "Help someone else",
		body: "When you know an answer or helpful link, share it forward."
	},
	{
		index: "03",
		title: "Keep conversations clear",
		body: "Use the right group so leads, briefs, and reviews stay easy to find."
	}
];
function CommunityPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
			eyebrow: "Our Community",
			title: "Focused Groups for Learning and Building.",
			body: "Nova Gen is organized into clear community groups so beginners and builders can ask questions, find opportunities, and share work without clutter.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: SITE.tallyUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
				children: ["Apply to Join", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/initiatives/bi-weekly-challenge",
				className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20",
				children: ["Bi-Weekly Challenge", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Inside the Community",
					title: "Where Conversations Happen",
					intro: "Newbies and experienced builders share the same groups, each focused on a practical topic."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3",
					children: CHANNELS.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-line bg-surface p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold text-foreground",
							children: channel.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-dim",
							children: channel.body
						})]
					}, channel.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Participation",
					title: "How Members Take Part",
					intro: "Three simple habits keep the community helpful for everyone."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-8 lg:grid-cols-3",
					children: PARTICIPATION_HABITS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-line bg-background p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-[0.12em] text-[#098A36] tabular-nums",
								children: item.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-lg font-semibold text-foreground",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-dim",
								children: item.body
							})
						]
					}, item.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Shared Principles",
						title: "How We Build Together"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: PRINCIPLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-xl border border-line bg-surface p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold tracking-[0.12em] text-dim tabular-nums",
									children: item.index
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg font-semibold text-foreground",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-dim",
									children: item.body
								})
							]
						}, item.index))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
						className: "mt-12 max-w-3xl font-display text-2xl leading-snug font-medium text-foreground sm:text-4xl",
						children: [
							"\"",
							PHILOSOPHY.quote,
							"\""
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16 sm:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-forest p-8 text-white sm:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
							children: "How to Join"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "editorial-display mt-3 max-w-2xl text-2xl text-white sm:text-4xl",
							children: "Fill out the community membership form to get started"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-sm leading-relaxed text-white/80",
							children: "Tell us what you want to learn or explore. Beginners are welcome, and our team reviews every submission directly."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: SITE.tallyUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
								children: ["Open Membership Form", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/join",
								className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10",
								children: ["View Join Steps", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						})
					]
				})
			})
		})
	] });
}
var SplitComponent = CommunityPage;
//#endregion
export { SplitComponent as component };
