import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowRight, i as ArrowUpRight, r as ChevronDown } from "../_libs/lucide-react.mjs";
import { S as cn, _ as SITE, c as HOW_IT_WORKS, d as MOMENTS, i as ECOSYSTEM, m as PILLARS, o as HERO_IMAGE, p as PHILOSOPHY, r as DISCIPLINES, s as HOME_FAQS, t as CHALLENGE, u as METRICS, v as SectionHeading } from "./site-layout-BzY4st1p.mjs";
import { t as MomentGallery } from "./moments-BiN9ohTl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-RCTJ4anD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden border-b border-line bg-forest",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-[520px] w-full sm:min-h-[600px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: HERO_IMAGE,
					alt: "Young African tech builders together at a community event",
					referrerPolicy: "no-referrer",
					className: "absolute inset-0 h-full w-full object-cover object-[center_20%]",
					loading: "eager",
					decoding: "sync"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 bg-gradient-to-t from-[#05140B]/95 via-[#05140B]/70 to-[#05140B]/35"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mx-auto flex min-h-[520px] max-w-6xl flex-col justify-end px-5 pt-28 pb-14 sm:min-h-[600px] sm:pb-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
							children: SITE.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "editorial-display max-w-3xl text-3xl text-white sm:text-4xl lg:text-[3.15rem]",
								children: ["Building the Next Generation of ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "Tech Talent."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/join",
									className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
									children: ["Join the Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/initiatives/bi-weekly-challenge",
									className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20",
									children: ["Explore Challenges", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg",
							children: "Learn, build, and grow in tech alongside peers across Africa. Beginners and builders welcome."
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden border-t border-white/10 bg-[#05140B] py-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ticker-track flex w-max items-center whitespace-nowrap",
				children: [...DISCIPLINES, ...DISCIPLINES].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center text-xs font-semibold tracking-[0.14em] text-white/75 uppercase",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "mx-4 text-primary",
						children: "·"
					})]
				}, `${item}-${i}`))
			})
		})]
	});
}
function CommunityHighlights() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-5 py-10 sm:py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: METRICS.map((metric) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line bg-background p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.12em] text-[#098A36] uppercase",
							children: metric.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-base font-semibold text-foreground",
							children: metric.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed text-dim",
							children: metric.detail
						})
					]
				}, metric.label))
			})
		})
	});
}
function EditorialStory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-20 sm:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-2xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "About Nova Gen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "editorial-display mt-3 text-2xl text-foreground sm:text-4xl lg:text-[2.5rem]",
						children: ["More Than a Community. A Place to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#098A36]",
							children: "Grow."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed text-dim",
						children: PHILOSOPHY.note
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-14 grid items-start gap-10 md:grid-cols-3 md:gap-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex flex-col gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "order-2 md:order-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-semibold text-foreground",
								children: "Built Around People"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-dim",
								children: "Complete beginners sit alongside experienced builders. Everyone has something to offer, and everyone has something to learn."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "order-1 overflow-hidden rounded-xl border border-line bg-forest md:order-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: MOMENTS[2]?.src,
								alt: MOMENTS[2]?.alt ?? "Nova Gen members at a community gathering",
								referrerPolicy: "no-referrer",
								className: "aspect-[4/3] w-full object-cover",
								loading: "eager",
								decoding: "sync"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex flex-col gap-5 md:mt-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-hidden rounded-xl border border-line bg-forest",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: MOMENTS[0]?.src,
								alt: MOMENTS[0]?.alt ?? "Nova Gen builders at a community expo",
								referrerPolicy: "no-referrer",
								className: "aspect-[4/3] w-full object-cover",
								loading: "eager",
								decoding: "sync"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-semibold text-foreground",
							children: "Driven by Contribution"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-dim",
							children: "Members share resources, ask honest questions, build at their own pace, and help others find their footing."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex flex-col gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "order-2 md:order-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-semibold text-foreground",
								children: "A Bigger Future"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-dim",
								children: "A connected generation of African tech talent with access to peers, mentors, and real opportunities."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "order-1 overflow-hidden rounded-xl border border-line bg-forest md:order-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: MOMENTS[3]?.src,
								alt: MOMENTS[3]?.alt ?? "Nova Gen members sharing flyers between sessions",
								referrerPolicy: "no-referrer",
								className: "aspect-[4/3] w-full object-cover",
								loading: "eager",
								decoding: "sync"
							})
						})]
					})
				]
			})]
		})
	});
}
function ChallengeAndPillarsBand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-line bg-forest text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
					children: "Bi-Weekly Challenge"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "editorial-display mt-3 text-2xl text-white sm:text-4xl",
					children: CHALLENGE.heroTitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-lg text-base leading-relaxed text-white/80",
					children: "Every two weeks, pick up a shared brief, get peer feedback mid-week, and finish a real project by Saturday."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-8 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold tracking-[0.12em] text-primary uppercase",
								children: "Monday"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-white/85",
								children: "Challenge brief drops"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold tracking-[0.12em] text-primary uppercase",
								children: "Mid-Week"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-white/85",
								children: "Drafts & peer feedback"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold tracking-[0.12em] text-primary uppercase",
								children: "Saturday"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-white/85",
								children: "Project submission"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold tracking-[0.12em] text-primary uppercase",
								children: "Spotlight"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-white/85",
								children: "Featured on @NovaGenHQ"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/initiatives/bi-weekly-challenge",
						className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
						children: ["View Challenge Briefs", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-4 lg:pt-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
								children: "What Drives Nova Gen"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "editorial-display mt-2 text-2xl text-white sm:text-3xl",
								children: "Built on Mentorship, Reviews, and Real Meetups"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 text-sm leading-relaxed text-white/75",
								children: "Beyond the bi-weekly briefs, members grow through open feedback, peer guidance, and local gatherings."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-xl border border-white/15 bg-black/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: MOMENTS[1]?.src,
							alt: MOMENTS[1]?.alt ?? "Nova Gen members together at a campus tech event",
							referrerPolicy: "no-referrer",
							className: "h-56 w-full object-cover sm:h-64",
							loading: "eager",
							decoding: "sync"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-5 sm:grid-cols-2",
						children: PILLARS.map((pillar) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/[0.05] p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: pillar.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm leading-relaxed text-white/75",
								children: pillar.body
							})]
						}, pillar.title))
					})
				]
			})]
		})
	});
}
function InsideNovaGen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-5 py-20 sm:py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Inside Nova Gen",
						title: "Everything You Need to Move Forward.",
						intro: "Clear spaces so beginners and active builders can ask questions, build together, and grow."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-7 grid gap-3 sm:grid-cols-2",
						children: HOW_IT_WORKS.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("rounded-lg border border-line bg-background p-4", idx === HOW_IT_WORKS.length - 1 && "sm:col-span-2"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-foreground",
								children: step.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-relaxed text-dim",
								children: step.body
							})]
						}, step.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/community",
							className: "inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-[#098A36]",
							children: ["Explore the Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						})
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-4 lg:pt-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Community Groups"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "editorial-display mt-2 text-2xl text-foreground sm:text-3xl",
								children: "Groups Inside the Community"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-dim",
								children: "Dedicated groups where members introduce themselves, share opportunities, and ask for feedback."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: ECOSYSTEM.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("rounded-xl border border-line bg-background p-6", idx === ECOSYSTEM.length - 1 && "sm:col-span-2"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-lg font-semibold text-foreground",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm leading-relaxed text-dim",
								children: item.body
							})]
						}, item.title))
					})]
				})]
			})
		})
	});
}
function MomentsSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-20 sm:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Community Experiences",
					title: "Beyond the Screen. Together.",
					intro: "Snapshots from tech expos, campus meetups, and community days."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/events",
					className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary",
					children: ["Events & Meetups", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MomentGallery, {})]
		})
	});
}
function FaqSection() {
	const [openIndex, setOpenIndex] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Questions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "editorial-display mt-3 text-3xl text-foreground sm:text-4xl",
					children: "Frequently Asked Questions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-sm text-sm leading-relaxed text-dim",
					children: "Quick answers for beginners, builders, and potential partners."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-line border-y border-line",
				children: HOME_FAQS.map((item, idx) => {
					const isOpen = openIndex === idx;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": isOpen,
						onClick: () => setOpenIndex(isOpen ? -1 : idx),
						className: "flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-foreground transition-colors hover:text-[#098A36]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("h-4 w-4 shrink-0 text-dim transition-transform duration-150", isOpen && "rotate-180 text-foreground") })]
					}), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pb-5 text-sm leading-relaxed text-dim",
						children: item.a
					}) : null] }, item.q);
				})
			})]
		})
	});
}
function FinalCall() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16 sm:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-forest px-7 py-12 text-white sm:px-14 sm:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
								children: "Open to New Members"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "editorial-display mt-3 text-2xl text-white sm:text-4xl",
								children: "Your Next Opportunity Could Start Here."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-base leading-relaxed text-white/80",
								children: "Starting out in tech or already shipping projects? Come build with us."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: SITE.tallyUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
							children: ["Open Membership Form", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/join",
							className: "inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10",
							children: "How Joining Works"
						})]
					})]
				})
			})
		})
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommunityHighlights, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialStory, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChallengeAndPillarsBand, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsideNovaGen, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MomentsSection, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqSection, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCall, {})
	] });
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };
