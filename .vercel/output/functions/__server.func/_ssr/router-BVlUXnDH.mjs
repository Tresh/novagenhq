import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { y as SiteLayout } from "./site-layout-BzY4st1p.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BVlUXnDH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DiFt5UaV.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[70vh] items-center justify-center bg-background px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold tracking-[0.12em] text-dim tabular-nums",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-3xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-dim",
					children: "The page you are looking for does not exist or has moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-95",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[70vh] items-center justify-center bg-background px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-medium tracking-tight text-foreground",
					children: "This page did not load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-dim",
					children: "Something went wrong on our end. Try refreshing or return to the home page."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-95",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-2",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$8 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Nova Gen | The Next Generation Starts Here" },
			{
				name: "description",
				content: "Nova Gen is a self-driven African technology community where developers, designers, and creators connect, collaborate, and build together."
			},
			{
				name: "author",
				content: "Nova Gen"
			},
			{
				property: "og:title",
				content: "Nova Gen | The Next Generation Starts Here"
			},
			{
				property: "og:description",
				content: "A self-driven African technology community where members ship bi-weekly challenges, review projects, and share opportunities."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@NovaGenHQ"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bai+Jamjuree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Fahkwang:wght@500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$8.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
	});
}
var $$splitComponentImporter$7 = () => import("./routes-RCTJ4anD.mjs");
var Route$7 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Nova Gen | African technology community" },
		{
			name: "description",
			content: "Nova Gen is a self-driven African technology community. Members ship a bi-weekly challenge, review each other's work, and move opportunities through the group."
		},
		{
			property: "og:title",
			content: "Nova Gen | The Next Generation Starts Here"
		},
		{
			property: "og:description",
			content: "A self-driven African technology community: bi-weekly challenges, project reviews, and opportunities that move through the group."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./about-CgpyyTKZ.mjs");
var Route$6 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About | Nova Gen" },
		{
			name: "description",
			content: "The story behind the name, the mission and vision of Nova Gen, and the team that keeps the community running."
		},
		{
			property: "og:title",
			content: "About Nova Gen"
		},
		{
			property: "og:description",
			content: "A self-driven African technology community: the story behind the name, the mission, the vision, and the team."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./community-Bhyfmy-V.mjs");
var Route$5 = createFileRoute("/community")({
	head: () => ({ meta: [
		{ title: "Community | Nova Gen" },
		{
			name: "description",
			content: "Six community spaces and the habits that keep them useful at Nova Gen."
		},
		{
			property: "og:title",
			content: "The Nova Gen community"
		},
		{
			property: "og:description",
			content: "Six spaces for conversation, challenges, reviews, and opportunities."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./events-C_OXhP-e.mjs");
var Route$4 = createFileRoute("/events")({
	head: () => ({ meta: [
		{ title: "Events | Nova Gen" },
		{
			name: "description",
			content: "Virtual sessions, in-person days, and partner working sessions the Nova Gen community takes part in."
		},
		{
			property: "og:title",
			content: "Nova Gen events"
		},
		{
			property: "og:description",
			content: "Expos, campus days, and partner sessions, online and in person."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./join-B53CvKzd.mjs");
var Route$3 = createFileRoute("/join")({
	head: () => ({ meta: [
		{ title: "Join | Nova Gen" },
		{
			name: "description",
			content: "Apply to join Nova Gen: what the application asks, what happens after, and what members get once they're in."
		},
		{
			property: "og:title",
			content: "Join Nova Gen"
		},
		{
			property: "og:description",
			content: "Apply to join a self-driven African technology community. Tell us what you build and what you want next."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./partnerships-CMIPg4dT.mjs");
var Route$2 = createFileRoute("/partnerships")({
	head: () => ({ meta: [
		{ title: "Partnerships | Nova Gen" },
		{
			name: "description",
			content: "Areas Nova Gen is open to exploring with partners: sessions, sponsored challenges, talent pipelines, and joint events."
		},
		{
			property: "og:title",
			content: "Partner with Nova Gen"
		},
		{
			property: "og:description",
			content: "Work with a community that already builds: sessions, sponsored challenges, talent, and joint events."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./privacy-CaIAdUh3.mjs");
var Route$1 = createFileRoute("/privacy")({
	head: () => ({ meta: [
		{ title: "Privacy Policy | Nova Gen" },
		{
			name: "description",
			content: "How Nova Gen collects, uses, protects, and handles personal information across our community."
		},
		{
			property: "og:title",
			content: "Privacy Policy | Nova Gen"
		},
		{
			property: "og:description",
			content: "Read the Nova Gen Privacy Policy covering membership forms, community spaces, partnerships, and your privacy rights."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./bi-weekly-challenge-BbBu-ez2.mjs");
var Route = createFileRoute("/initiatives/bi-weekly-challenge")({
	head: () => ({ meta: [
		{ title: "Bi-Weekly Challenge | Nova Gen" },
		{
			name: "description",
			content: "How the Nova Gen bi-weekly challenge works, from the Monday brief to peer reviews and Saturday submissions."
		},
		{
			property: "og:title",
			content: "The Nova Gen bi-weekly challenge"
		},
		{
			property: "og:description",
			content: "A recurring build rhythm with a shared brief, peer feedback, Saturday submissions, and community sharing."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$7.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$8
	}),
	AboutRoute: Route$6.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$8
	}),
	CommunityRoute: Route$5.update({
		id: "/community",
		path: "/community",
		getParentRoute: () => Route$8
	}),
	EventsRoute: Route$4.update({
		id: "/events",
		path: "/events",
		getParentRoute: () => Route$8
	}),
	JoinRoute: Route$3.update({
		id: "/join",
		path: "/join",
		getParentRoute: () => Route$8
	}),
	PartnershipsRoute: Route$2.update({
		id: "/partnerships",
		path: "/partnerships",
		getParentRoute: () => Route$8
	}),
	PrivacyRoute: Route$1.update({
		id: "/privacy",
		path: "/privacy",
		getParentRoute: () => Route$8
	}),
	InitiativesBiWeeklyChallengeRoute: Route.update({
		id: "/initiatives/bi-weekly-challenge",
		path: "/initiatives/bi-weekly-challenge",
		getParentRoute: () => Route$8
	})
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
