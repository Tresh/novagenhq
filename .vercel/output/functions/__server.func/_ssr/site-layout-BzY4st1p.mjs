import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ArrowUpRight, n as Menu, t as X } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-layout-BzY4st1p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Nova Gen site content. Single source of truth for copy, nav, and asset URLs.
* Browser-safe: no server-only imports, no process.env.
*/
var LOGO = "/images/novagen-mark.jpeg";
var HERO_IMAGE = "/assets/aistudio/20261121_155730_afc63022.jpg";
var CHALLENGE_ART = "/images/challenge-task-03-04.png";
var GATHERING_01 = "/images/community-gathering-01.jpg";
var GATHERING_02 = "/images/community-gathering-02.jpg";
var GATHERING_03 = "/images/community-gathering-03.jpg";
var EVENT_04 = "/images/community-event-04.jpg";
var EVENT_05 = "/images/community-event-05.jpg";
var SITE = {
	name: "Nova Gen",
	shortName: "NovaGen",
	tagline: "The Next Generation Starts Here.",
	claim: "A youth-led tech community for learning, building, and growing together across Africa.",
	description: "Nova Gen is an African tech community where beginners, developers, designers, and creators connect, learn, and build real projects together.",
	tallyUrl: "https://tally.so/r/xVJBLr",
	xUrl: "https://x.com/NovaGenHQ",
	xHandle: "@NovaGenHQ",
	whatsapp: "@NovaGen Whatsapp Community",
	email: "novagen.hub@outlook.com",
	websiteUrl: "https://novagenhq.vercel.app",
	year: 2026
};
var NAV = [
	{
		label: "About",
		to: "/about"
	},
	{
		label: "Community",
		to: "/community"
	},
	{
		label: "Bi-Weekly Challenge",
		to: "/initiatives/bi-weekly-challenge"
	},
	{
		label: "Events",
		to: "/events"
	},
	{
		label: "Partnerships",
		to: "/partnerships"
	}
];
var DISCIPLINES = [
	"Beginners",
	"Developers",
	"UI/UX Designers",
	"Product Thinkers",
	"Data Analysts",
	"AI/ML Builders",
	"No-Code Creators",
	"Founders",
	"Creatives"
];
var METRICS = [
	{
		value: "Beginners Welcome",
		label: "Start Where You Are",
		detail: "Newcomers and active builders learn side by side."
	},
	{
		value: "Peer Reviews",
		label: "Friendly Feedback",
		detail: "Share early drafts and get honest pointers."
	},
	{
		value: "Every 2 Weeks",
		label: "Build Challenges",
		detail: "Practical briefs from Monday to Saturday."
	},
	{
		value: "Online & Local",
		label: "Meetups & Sessions",
		detail: "Campus hangouts, workshops, and X Spaces."
	}
];
var PILLARS = [
	{
		title: "Mentorship & Guidance",
		body: "Ask questions openly and learn from peers, moderators, and community leads."
	},
	{
		title: "Bi-Weekly Build Sprints",
		body: "A focused brief every two weeks helps beginners and builders stay consistent."
	},
	{
		title: "Project Reviews",
		body: "Share rough progress at any level and get constructive feedback to improve."
	},
	{
		title: "Meetups & Campus Days",
		body: "Connect beyond screens through local hangouts, X Spaces, and workshops."
	}
];
var PHILOSOPHY = {
	quote: "We provide the structure. The members create the activity.",
	note: "Nova Gen welcomes beginners, learners, and experienced builders across Africa. Everyone has something to offer, and everyone has something to learn."
};
var HOW_IT_WORKS = [
	{
		index: "01",
		title: "Connect",
		body: "Meet peers across Africa."
	},
	{
		index: "02",
		title: "Build",
		body: "Practice with small projects."
	},
	{
		index: "03",
		title: "Ask & Learn",
		body: "Get unstuck with beginner help."
	},
	{
		index: "04",
		title: "Discover",
		body: "Find gigs, roles, and events."
	},
	{
		index: "05",
		title: "Get Reviews",
		body: "Improve with peer feedback."
	}
];
var PRINCIPLES = [
	{
		index: "01",
		title: "Growth Together",
		body: "Skills develop faster when beginners and experienced builders learn in the open."
	},
	{
		index: "02",
		title: "Honest Feedback",
		body: "Share works in progress early so a second pair of eyes can help you improve."
	},
	{
		index: "03",
		title: "Shared Opportunities",
		body: "Internships, entry-level roles, events, and collaborations circulate openly."
	}
];
var ECOSYSTEM = [
	{
		title: "General Chat",
		body: "Introductions, beginner questions, and daily tech conversations."
	},
	{
		title: "Jobs & Leads",
		body: "Internships, entry-level roles, freelance gigs, and grants shared by members."
	},
	{
		title: "Events & Resources",
		body: "Starter guides, workshops, talks, and community events."
	},
	{
		title: "Project Reviews",
		body: "Post early work for supportive peer feedback before launching."
	},
	{
		title: "Community Support",
		body: "Ask questions at any level, share wins, and find collaborators."
	}
];
var CHANNELS = [
	{
		name: "General Chat",
		body: "Introductions, beginner questions, and everyday tech conversations."
	},
	{
		name: "Jobs & Leads",
		body: "Internships, bounties, freelance gigs, grants, and referrals."
	},
	{
		name: "Events & Resources",
		body: "Starter guides, workshops, talks, and upcoming meetups."
	},
	{
		name: "Announcements",
		body: "Challenge briefs, deadlines, and community notices."
	},
	{
		name: "Content Creators",
		body: "Member stories, write-ups, design breakdowns, and videos."
	},
	{
		name: "Project Reviews",
		body: "Friendly peer feedback on projects in progress at any stage."
	}
];
var VALUES = [
	{
		title: "Intentionality",
		body: "Pick what you want to learn or build and show up consistently."
	},
	{
		title: "Access",
		body: "Opportunity should be shared openly, not kept behind closed doors."
	},
	{
		title: "Excellence",
		body: "Thoughtful feedback helps you improve from wherever you start."
	},
	{
		title: "Community",
		body: "The group grows stronger when members help each other move forward."
	},
	{
		title: "Curiosity",
		body: "Questions are welcome at every level, especially when starting out."
	},
	{
		title: "Authenticity",
		body: "Share real work, honest questions, and steady progress."
	},
	{
		title: "Global Mindset",
		body: "African by origin, learning and building for a global stage."
	},
	{
		title: "Reciprocity",
		body: "Pass on what you learn to the next person joining."
	}
];
var MOMENTS = [
	{
		src: EVENT_04,
		alt: "Nova Gen members with lanyards and community totes at an expo booth.",
		wide: true
	},
	{
		src: EVENT_05,
		alt: "Nova Gen members at the AWS Student Builder Group backdrop at Lagos State University.",
		wide: true
	},
	{
		src: GATHERING_01,
		alt: "Members at the 20 Years of Bringing Africa On-Chain session.",
		wide: false
	},
	{
		src: GATHERING_02,
		alt: "Nova Gen members sharing community flyers between sessions.",
		wide: false
	},
	{
		src: GATHERING_03,
		alt: "Nova Gen members in front of an adoption timeline banner.",
		wide: false
	}
];
var TEAM = [
	{
		name: "Tomiwa Sanni",
		role: "Founder & Community Lead",
		badge: "Founder / Lead",
		initials: "TS",
		image: "/images/team/tomiwa.webp",
		body: "Founded Nova Gen and guides community direction and culture."
	},
	{
		name: "Angel Batubo",
		role: "Second Community Lead",
		badge: "Co-Founder",
		initials: "AB",
		image: "/images/team/angel.webp",
		body: "Co-leads community programs, initiatives, and member growth."
	},
	{
		name: "Awoyale Olamilekan (Laycon)",
		role: "Community Manager",
		badge: "Community Manager",
		initials: "AO",
		image: "/images/team/laycon.webp",
		body: "Runs day-to-day operations, member onboarding, and engagement."
	},
	{
		name: "Valian Sajoh",
		role: "Community Moderator",
		badge: "Moderator",
		initials: "VS",
		image: "/images/team/valian.webp",
		body: "Supports peer reviews and helps new members settle in."
	},
	{
		name: "Sunday Esther (Essy)",
		role: "Community Moderator",
		badge: "Moderator",
		initials: "SE",
		image: "/images/team/esther.webp",
		body: "Guides group conversations, project feedback, and event planning."
	}
];
var CHALLENGE = {
	code: "Task 03-04",
	title: "Farm to Future: The Scenario",
	deadline: "Saturday 14th Nov 2026",
	cadence: "Every two weeks",
	heroTitle: "Learn. Build. Share. Repeat.",
	heroBody: "A bi-weekly challenge that helps beginners and builders practice consistently, get friendly feedback, and finish real projects.",
	steps: [
		{
			day: "Monday",
			title: "Brief drops",
			body: "A scoped challenge brief is shared. Pick your angle and declare what you want to try."
		},
		{
			day: "Mid-Week",
			title: "Peer feedback",
			body: "Share rough drafts, sketches, or code in progress and get constructive tips."
		},
		{
			day: "Iterate",
			title: "Refine the work",
			body: "Apply review suggestions and wrap up a clear demo or write-up."
		},
		{
			day: "Saturday",
			title: "Final submission",
			body: "Submit your project, design, write-up, or prototype before the deadline."
		},
		{
			day: "Spotlight",
			title: "Shared on @NovaGenHQ",
			body: "Standout submissions and member efforts are featured on X."
		}
	],
	entries: [{
		code: "Task 03-04",
		status: "Past challenge",
		title: "Farm to Future: The Scenario",
		deadline: "Saturday 14th Nov 2026",
		brief: "Farmers spend months cultivating crops, yet poor storage, transport gaps, and limited market access cause major losses while buyers struggle for fair prices.",
		task: "Explore any part of the agricultural value chain and propose a practical solution using your skill: design, code, AI, storytelling, research, or strategy.",
		deliverables: [
			"A clear problem or opportunity you identified",
			"Your proposed solution across the agricultural value chain",
			"How it works and who benefits from it"
		],
		image: CHALLENGE_ART
	}],
	archiveTitle: "Challenge archive",
	archiveIntro: "Review past challenge briefs, deliverables, and scenario breakdowns.",
	emptyTitle: "No challenges listed yet",
	emptyBody: "When a challenge is ready, it will be added here. The challenge runs every two weeks.",
	detailLabels: {
		brief: "Scenario breakdown",
		task: "Your task",
		deliverables: "What to show",
		submission: "Open membership form",
		close: "Close brief"
	}
};
var EVENTS = { categories: [{
	index: "01",
	title: "In-Person Meetups & Hangouts",
	body: "Campus days, tech expos, and local hangouts where members connect in person."
}, {
	index: "02",
	title: "Virtual Workshops & X Spaces",
	body: "Online sessions, beginner clinics, and career talks accessible from anywhere."
}] };
var PARTNERSHIPS = {
	areas: [
		{
			title: "Campus Ambassador Programs",
			body: "Build campus tech presence, student clubs, and activations across African universities."
		},
		{
			title: "Creator Campaigns & Marketing",
			body: "Work with Nova Gen writers, designers, and video creators on product storytelling."
		},
		{
			title: "Hackathons & Build Sprints",
			body: "Sponsor a bi-weekly challenge brief or co-host a focused build sprint."
		},
		{
			title: "Practical Workshops",
			body: "Host hands-on clinics, design critiques, and career sessions for learners and builders."
		},
		{
			title: "Talent & Opportunity Pipelines",
			body: "Share internships, entry-level roles, bounties, and contract openings with members."
		},
		{
			title: "Events & Activations",
			body: "Co-create meetups, conferences, and ecosystem gatherings alongside Nova Gen."
		}
	],
	note: "These are open partnership areas Nova Gen is ready to explore with aligned teams, not pre-packaged programmes already running.",
	lead: {
		title: "ARISE: Awakening the Giant Within You",
		body: "Nova Gen collaborated with Harness and Honest on ARISE, an online conference equipping members with practical insights and connections.",
		format: "Online conference",
		collaborator: "Harness / Honest (ARISE)",
		host: "Nonye Victory"
	}
};
var HOME_FAQS = [
	{
		q: "Can beginners or newbies with no prior experience join?",
		a: "Yes. Beginners and people just starting out in tech are welcome. You do not need finished projects or expert skills to join, ask questions, and contribute."
	},
	{
		q: "Who else is inside Nova Gen?",
		a: "Students, newcomers, developers, UI/UX designers, product thinkers, data analysts, AI/ML builders, no-code creators, founders, and creatives."
	},
	{
		q: "How does the Bi-Weekly Challenge work?",
		a: "A brief drops on Monday. Members share rough drafts mid-week for feedback, refine their work, submit on Saturday, and standout projects are shared on @NovaGenHQ."
	},
	{
		q: "Is there a fee to join?",
		a: "No. Joining through the community membership form and taking part in challenges and discussions is free."
	},
	{
		q: "What happens after I submit the membership form?",
		a: "The community team reads every submission and follows up directly with onboarding details."
	},
	{
		q: "How can organisations partner with Nova Gen?",
		a: "Teams can collaborate on campus programs, creator campaigns, build sprints, or workshops by reaching out to @NovaGenHQ on X."
	}
];
var JOIN = {
	headline: "Start Learning and Building With Peers.",
	body: "Whether you are brand new to tech or already shipping projects, fill out the community membership form and tell us what you want to explore.",
	formUrl: SITE.tallyUrl,
	steps: [
		{
			title: "Fill the Membership Form",
			body: "Tell us your interests, what you want to learn, and where you are starting from."
		},
		{
			title: "Team Review",
			body: "Our leads and community managers read every submission and reply directly."
		},
		{
			title: "Join the Community",
			body: "Get invited into our community groups to introduce yourself, ask questions, and take part."
		}
	]
};
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function BuilderCursor() {
	const [pos, setPos] = (0, import_react.useState)({
		x: -100,
		y: -100,
		visible: false
	});
	const [active, setActive] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const finePointer = window.matchMedia("(pointer: fine)");
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
		if (!finePointer.matches || reducedMotion.matches) return;
		const handleMove = (e) => {
			const target = e.target;
			const interactive = Boolean(target?.closest("a, button, [role='button'], summary"));
			setActive(interactive);
			setPos({
				x: e.clientX,
				y: e.clientY,
				visible: true
			});
		};
		const handleLeave = () => setPos((prev) => ({
			...prev,
			visible: false
		}));
		window.addEventListener("mousemove", handleMove, { passive: true });
		document.addEventListener("mouseleave", handleLeave);
		return () => {
			window.removeEventListener("mousemove", handleMove);
			document.removeEventListener("mouseleave", handleLeave);
		};
	}, []);
	if (!pos.visible) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": "true",
		className: "pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block",
		style: {
			transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
			transition: "transform 90ms cubic-bezier(0.16, 1, 0.3, 1)"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("-translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150", active ? "h-7 w-7 scale-110 border-primary bg-transparent" : "h-4 w-4 scale-100 border-[#082917]/40 bg-transparent") })
	});
}
function Wordmark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap", className),
		"aria-label": "Nova Gen home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: LOGO,
			alt: "Nova Gen logo",
			referrerPolicy: "no-referrer",
			className: "h-9 w-9 shrink-0 rounded-lg border border-line object-cover"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-base font-bold tracking-tight text-foreground uppercase",
			children: "NOVA GEN"
		})]
	});
}
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-6 md:flex",
					"aria-label": "Main",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "shrink-0 whitespace-nowrap text-sm font-medium text-dim underline-offset-4 transition-colors hover:text-foreground hover:underline [&.active]:text-foreground [&.active]:underline [&.active]:decoration-primary [&.active]:decoration-2",
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/join",
						className: "hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex",
						children: ["Join Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen(true),
						"aria-expanded": open,
						"aria-label": "Open menu",
						className: "inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors hover:text-[#098A36] md:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-6 w-6" })
					})]
				})
			]
		})
	}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 md:hidden",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Mobile navigation",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "fixed inset-0 bg-black/45 backdrop-blur-xs",
			onClick: () => setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "fixed inset-y-0 right-0 flex h-dvh w-72 max-w-[82vw] flex-col justify-between border-l border-line bg-white px-6 py-6 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen(false),
						"aria-label": "Close menu",
						className: "inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors hover:text-[#098A36]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-1 flex-col items-center justify-center gap-7 text-center",
					"aria-label": "Mobile",
					children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						onClick: () => setOpen(false),
						className: "text-lg font-medium text-foreground transition-colors hover:text-[#098A36] [&.active]:font-semibold [&.active]:text-[#098A36]",
						children: item.label
					}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/join",
						onClick: () => setOpen(false),
						className: "mt-2 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95",
						children: ["Join Community", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center text-xs text-dim",
					children: [
						SITE.name,
						" | ",
						SITE.xHandle
					]
				})
			]
		})]
	}) : null] });
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-line bg-surface",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-display text-lg font-medium text-foreground",
						children: SITE.tagline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-sm text-sm leading-relaxed text-dim",
						children: SITE.claim
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Navigation"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2.5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "text-dim transition-colors hover:text-foreground",
							children: "About Us"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/community",
							className: "text-dim transition-colors hover:text-foreground",
							children: "Our Community"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/initiatives/bi-weekly-challenge",
							className: "text-dim transition-colors hover:text-foreground",
							children: "Bi-Weekly Challenge"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/events",
							className: "text-dim transition-colors hover:text-foreground",
							children: "Events & Sessions"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/partnerships",
							className: "text-dim transition-colors hover:text-foreground",
							children: "Partnerships"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/join",
							className: "text-dim transition-colors hover:text-foreground",
							children: "Join the Community"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Social & Legal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2.5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: SITE.xUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex items-center gap-1.5 text-dim transition-colors hover:text-foreground",
							children: [
								"X: ",
								SITE.xHandle,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: SITE.tallyUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex items-center gap-1.5 text-dim transition-colors hover:text-foreground",
							children: ["Community Membership Form", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/privacy",
							className: "text-dim transition-colors hover:text-foreground",
							children: "Privacy Policy"
						}) })
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-dim sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					SITE.year,
					" ",
					SITE.name,
					". All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/privacy",
							className: "transition-colors hover:text-foreground",
							children: "Privacy Policy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "|"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "African Tech Community" })
					]
				})]
			})
		})]
	});
}
function SiteLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderCursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function SectionHeading({ eyebrow, title, intro, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("max-w-2xl", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "editorial-display mt-3 text-2xl text-foreground sm:text-4xl",
				children: title
			}),
			intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-base leading-relaxed text-dim",
				children: intro
			}) : null
		]
	});
}
function PageHero({ eyebrow, title, body, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden border-b border-line bg-forest",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: HERO_IMAGE,
				alt: "Nova Gen community members together at a tech event",
				referrerPolicy: "no-referrer",
				className: "absolute inset-0 h-full w-full object-cover object-[center_22%]",
				loading: "eager",
				decoding: "sync"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "absolute inset-0 bg-gradient-to-t from-[#05140B]/95 via-[#05140B]/75 to-[#05140B]/50"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto max-w-6xl px-5 py-20 sm:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-[0.14em] text-primary uppercase",
						children: eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "editorial-display mt-4 max-w-3xl text-3xl text-white sm:text-4xl lg:text-[2.85rem]",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg",
						children: body
					}),
					children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 flex flex-wrap items-center gap-3",
						children
					}) : null
				]
			})
		]
	});
}
//#endregion
export { cn as S, SITE as _, EVENTS as a, TEAM as b, HOW_IT_WORKS as c, MOMENTS as d, PARTNERSHIPS as f, PageHero as g, PRINCIPLES as h, ECOSYSTEM as i, JOIN as l, PILLARS as m, CHANNELS as n, HERO_IMAGE as o, PHILOSOPHY as p, DISCIPLINES as r, HOME_FAQS as s, CHALLENGE as t, METRICS as u, SectionHeading as v, VALUES as x, SiteLayout as y };
