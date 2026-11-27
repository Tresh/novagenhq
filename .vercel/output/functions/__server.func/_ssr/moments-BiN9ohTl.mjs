import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { S as cn, d as MOMENTS } from "./site-layout-BzY4st1p.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moments-BiN9ohTl.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Compact community photo gallery sized proportionally across desktop and mobile.
*/
function MomentGallery({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className),
		children: MOMENTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
			className: "overflow-hidden rounded-xl border border-line bg-forest",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: item.src,
				alt: item.alt,
				referrerPolicy: "no-referrer",
				className: "h-52 w-full object-cover sm:h-56",
				loading: "eager",
				decoding: "sync"
			})
		}, item.src))
	});
}
//#endregion
export { MomentGallery as t };
