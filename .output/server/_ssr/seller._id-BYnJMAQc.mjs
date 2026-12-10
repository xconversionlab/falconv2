import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ListingGrid } from "./listing-card-2y3RWjsB.mjs";
import { V as queryListings, W as sellerFor, d as useMarket, f as Avatar, h as EmptyState, n as Route$1, v as ScreenHeader } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/seller._id-BYnJMAQc.js
var import_jsx_runtime = require_jsx_runtime();
function SellerPage() {
	const { id } = Route$1.useParams();
	const profile = useMarket((state) => state.profile);
	const listings = useMarket((state) => state.listings);
	const seller = sellerFor(id, profile);
	const mine = id === "me";
	const ads = queryListings(listings, {
		sellerId: id,
		status: "active"
	});
	const city = ads[0]?.city;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: mine ? "Your stall" : seller.name })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3.5 rounded-card border border-line bg-surface p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: mine ? profile.name || "You" : seller.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-lg font-bold text-ink",
					children: mine ? profile.name || "You" : seller.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						"On Falcon since ",
						seller.since,
						city ? ` · ${city}` : ""
					]
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mb-3 text-base font-bold text-ink",
					children: [
						ads.length,
						" live ",
						ads.length === 1 ? "ad" : "ads"
					]
				}), ads.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: ads }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: seller.name }),
					title: "No live ads",
					body: mine ? "Post something and it will show on your storefront." : "This seller has nothing up right now.",
					action: mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/sell",
						search: { edit: "" },
						className: "inline-flex h-11 items-center justify-center rounded-control bg-navy px-5 text-sm font-semibold text-surface",
						children: "Post an ad"
					}) : void 0
				})]
			})]
		})]
	});
}
export { SellerPage as component };
