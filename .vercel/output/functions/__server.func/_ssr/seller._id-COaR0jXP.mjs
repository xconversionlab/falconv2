import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as queryListings, P as sellerFor, c as Avatar, d as EmptyState, m as ScreenHeader, n as Route, y as useMarket } from "./router-C4hXMhoV.mjs";
import { t as ListingGrid } from "./listing-card-BROdutev.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seller._id-COaR0jXP.js
var import_jsx_runtime = require_jsx_runtime();
function SellerPage() {
	const { id } = Route.useParams();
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
		className: "min-h-full pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: mine ? "Your stall" : seller.name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: mine ? profile.name || "You" : seller.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-extrabold",
					children: mine ? profile.name || "You" : seller.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold text-muted",
					children: [
						"On Falcon since ",
						seller.since,
						city ? ` · ${city}` : ""
					]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mb-3 text-base font-extrabold",
					children: [
						ads.length,
						" live ",
						ads.length === 1 ? "ad" : "ads"
					]
				}), ads.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: ads }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: seller.name }),
					title: "No live ads",
					body: mine ? "Post something and it will show on your stall." : "This seller has nothing up right now.",
					action: mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/sell",
						search: { edit: "" },
						className: "inline-flex h-12 items-center justify-center rounded-control bg-navy px-5 font-extrabold text-surface",
						children: "Post an ad"
					}) : void 0
				})]
			})
		]
	});
}
//#endregion
export { SellerPage as component };
