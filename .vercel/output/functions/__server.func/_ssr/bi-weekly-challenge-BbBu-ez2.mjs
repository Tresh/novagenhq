import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowRight, i as ArrowUpRight, t as X } from "../_libs/lucide-react.mjs";
import { _ as SITE, g as PageHero, t as CHALLENGE, v as SectionHeading } from "./site-layout-BzY4st1p.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bi-weekly-challenge-BbBu-ez2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ChallengePage() {
	const [selectedEntry, setSelectedEntry] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
			eyebrow: "Bi-Weekly Challenge",
			title: CHALLENGE.heroTitle,
			body: CHALLENGE.heroBody,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: SITE.tallyUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
				children: ["Join to Participate", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "#archive",
				className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20",
				children: ["Browse Archive", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Weekly Rhythm",
					title: "How Each Two-Week Sprint Works",
					intro: "A simple cadence from Monday brief to mid-week feedback, Saturday submission, and X spotlight."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
					children: CHALLENGE.steps.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-line bg-surface p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold tracking-[0.12em] text-[#098A36] uppercase",
									children: step.day
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-dim tabular-nums",
									children: ["0", idx + 1]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-base font-semibold text-foreground",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm leading-relaxed text-dim",
								children: step.body
							})
						]
					}, step.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "archive",
			className: "border-b border-line bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Challenge Archive",
					title: CHALLENGE.archiveTitle,
					intro: CHALLENGE.archiveIntro
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10",
					children: CHALLENGE.entries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid max-w-3xl gap-6",
						children: CHALLENGE.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "overflow-hidden rounded-xl border border-line bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "shrink-0 bg-forest sm:w-56",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: entry.image,
										alt: `${entry.code}: ${entry.title} poster`,
										referrerPolicy: "no-referrer",
										className: "h-56 w-full object-cover sm:h-full",
										loading: "eager",
										decoding: "sync"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 flex-col justify-between p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#098A36] uppercase",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.status }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "|"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-nums",
													children: entry.code
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-display text-2xl font-bold text-foreground",
											children: entry.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2.5 line-clamp-3 text-sm leading-relaxed text-dim",
											children: entry.brief
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-5 pt-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-medium text-dim tabular-nums",
											children: ["Deadline: ", entry.deadline]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex flex-wrap gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedEntry(entry),
												className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:brightness-95",
												children: ["View Full Brief", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: SITE.tallyUrl,
												target: "_blank",
												rel: "noreferrer",
												className: "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary",
												children: ["Join Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
											})]
										})]
									})]
								})]
							})
						}, entry.code))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-line bg-background p-10 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold text-foreground",
							children: CHALLENGE.emptyTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-3 max-w-md text-sm text-dim",
							children: CHALLENGE.emptyBody
						})]
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16 sm:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-forest p-8 text-white sm:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "editorial-display max-w-xl text-3xl text-white sm:text-4xl",
							children: "Try the next Monday brief at your own pace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-sm leading-relaxed text-white/80",
							children: "First practice project or tenth build, challenge briefs drop every two weeks. Fill out the community membership form to join."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: SITE.tallyUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
								children: ["Open Membership Form", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/events",
								className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10",
								children: ["Community Events", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						})
					]
				})
			})
		}),
		selectedEntry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "challenge-modal-title",
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs",
			onClick: () => setSelectedEntry(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-line bg-surface p-6 shadow-xl sm:p-8",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4 border-b border-line pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold tracking-[0.1em] text-[#098A36] uppercase tabular-nums",
						children: [
							selectedEntry.code,
							" · ",
							selectedEntry.deadline
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "challenge-modal-title",
						className: "mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl",
						children: selectedEntry.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedEntry(null),
						"aria-label": "Close brief modal",
						className: "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-foreground transition hover:bg-surface-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "self-start overflow-hidden rounded-lg border border-line bg-forest",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: selectedEntry.image,
							alt: `${selectedEntry.code} poster`,
							referrerPolicy: "no-referrer",
							className: "h-auto w-full object-contain"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: CHALLENGE.detailLabels.brief
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-dim",
								children: selectedEntry.brief
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: CHALLENGE.detailLabels.task
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-dim",
								children: selectedEntry.task
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: CHALLENGE.detailLabels.deliverables
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-2 text-sm text-foreground",
								children: selectedEntry.deliverables.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-baseline gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-semibold text-[#098A36] tabular-nums",
										children: [
											"0",
											idx + 1,
											"."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
								}, item))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-3 border-t border-line pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: SITE.tallyUrl,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
									children: [CHALLENGE.detailLabels.submission, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedEntry(null),
									className: "inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface-2",
									children: CHALLENGE.detailLabels.close
								})]
							})
						]
					})]
				})]
			})
		}) : null
	] });
}
var SplitComponent = ChallengePage;
//#endregion
export { SplitComponent as component };
