import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as Heart, ot as Building2 } from "../_libs/lucide-react.mjs";
import { t as ListingGrid } from "./listing-card-2y3RWjsB.mjs";
import { d as useMarket, h as EmptyState, v as ScreenHeader, y as TextLink, z as formatPropertyPrice } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/saved-BE6lbYIW.js
var import_jsx_runtime = require_jsx_runtime();
function SavedPage() {
	const saved = useMarket((state) => state.saved);
	const listings = useMarket((state) => state.listings);
	const savedProperties = useMarket((state) => state.savedProperties);
	const properties = useMarket((state) => state.properties);
	const items = saved.map((id) => listings.find((listing) => listing.id === id)).filter((listing) => listing != null);
	const savedProps = savedProperties.map((id) => properties.find((p) => p.id === id)).filter((p) => p != null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Saved" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "hidden text-2xl font-bold text-ink md:block",
				children: "Saved & Wishlist"
			}), items.length === 0 && savedProps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-7" }),
				title: "Nothing saved yet",
				body: "Tap the heart on any marketplace listing or property and it will wait for you here.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
					to: "/",
					children: "Explore Falcon"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-8 md:mt-5",
				children: [savedProps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base font-bold text-ink",
						children: [
							"Saved Properties (",
							savedProps.length,
							")"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: savedProps.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/property/$id",
						params: { id: p.id },
						className: "flex gap-3 rounded-card border border-line bg-surface p-3 card-elevated hover:border-navy/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.images[0],
							alt: p.title,
							className: "size-20 shrink-0 rounded-control object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-sm font-bold tabular-nums text-navy",
									children: formatPropertyPrice(p)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-semibold text-ink",
									children: p.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-xs text-muted",
									children: [
										p.locality,
										", ",
										p.city
									]
								})
							]
						})]
					}, p.id))
				})] }) : null, items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mb-3 text-base font-bold text-ink",
					children: [
						"Marketplace Wishlist (",
						items.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items })] }) : null]
			})]
		})]
	});
}
export { SavedPage as component };
