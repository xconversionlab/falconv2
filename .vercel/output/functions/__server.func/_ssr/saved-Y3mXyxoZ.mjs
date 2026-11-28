import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { y as Heart } from "../_libs/lucide-react.mjs";
import { d as EmptyState, h as TextLink, m as ScreenHeader, y as useMarket } from "./router-C4hXMhoV.mjs";
import { t as ListingGrid } from "./listing-card-BROdutev.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saved-Y3mXyxoZ.js
var import_jsx_runtime = require_jsx_runtime();
function SavedPage() {
	const saved = useMarket((state) => state.saved);
	const listings = useMarket((state) => state.listings);
	const items = saved.map((id) => listings.find((listing) => listing.id === id)).filter((listing) => listing != null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Saved" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 py-4",
			children: items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-7" }),
				title: "Nothing saved",
				body: "Tap the heart on an ad and it will wait for you here.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
					to: "/",
					children: "Find something"
				})
			})
		})]
	});
}
//#endregion
export { SavedPage as component };
