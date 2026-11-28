import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as ChevronDown, l as Search, y as Heart } from "../_libs/lucide-react.mjs";
import { M as queryListings, _ as press, p as PriceTag, u as CategoryIcon, x as CATEGORIES, y as useMarket } from "./router-C4hXMhoV.mjs";
import { t as ListingGrid } from "./listing-card-BROdutev.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D-XRKmxe.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const city = useMarket((state) => state.city);
	const listings = useMarket((state) => state.listings);
	const reported = useMarket((state) => state.reported);
	const setLocationOpen = useMarket((state) => state.setLocationOpen);
	const board = listings.filter((listing) => !reported.includes(listing.id));
	const local = queryListings(board, {
		city: city === "All India" ? null : city,
		sort: "new"
	});
	const away = city === "All India" ? [] : queryListings(board, { sort: "new" }).filter((listing) => listing.city !== city);
	const featured = [...local].sort((a, b) => b.views - a.views).slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper/95 px-4 pt-3 pb-3 backdrop-blur-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/falcon-wordmark.png",
							alt: "Falcon",
							className: "h-8 w-auto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/saved",
							"aria-label": "Saved ads",
							className: cnPress("grid size-11 place-items-center rounded-full"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setLocationOpen(true),
						className: "mt-1 flex h-11 items-center gap-1 text-left text-sm font-extrabold text-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: city
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/search",
						search: {
							q: "",
							cat: "",
							sort: "new",
							cond: "",
							min: "",
							max: "",
							scope: "city"
						},
						className: "flex h-12 items-center gap-2 rounded-control border border-line bg-surface px-3 text-sm font-bold text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-navy" }), "Search mobiles, cars, sofas"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar flex gap-3 overflow-x-auto px-4 py-4",
				children: CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/category/$slug",
					params: { slug: category.slug },
					className: "flex w-16 shrink-0 flex-col items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 place-items-center rounded-card bg-brand-soft text-navy",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
							slug: category.slug,
							className: "size-6"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-center text-xs font-extrabold",
						children: category.label
					})]
				}, category.slug))
			}),
			featured.length > 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "pb-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-baseline justify-between px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-extrabold",
						children: "Featured"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-extrabold text-muted",
						children: "Most seen"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar flex gap-3 overflow-x-auto px-4",
					children: featured.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedCard, { listing }, listing.id))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: city === "All India" ? "Fresh recommendations" : `Fresh in ${city}`,
					count: local.length
				}), local.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: local }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-card border border-line bg-surface px-4 py-6 text-sm font-semibold text-muted",
					children: [
						"Nothing posted in ",
						city,
						" yet. Try another city, or look further away."
					]
				})]
			}),
			away.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Further away",
					count: away.length
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: away })]
			}) : null
		]
	});
}
function FeaturedCard({ listing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/listing/$id",
		params: { id: listing.id },
		className: "w-36 shrink-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative aspect-4/3 overflow-hidden rounded-card bg-brand-soft",
				children: listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: "",
					className: "h-full w-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center text-navy",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug: listing.category,
						className: "size-8"
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
				listing,
				className: "mt-1 block text-sm text-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "line-clamp-2 text-xs font-bold leading-snug",
				children: listing.title
			})
		]
	});
}
function SectionTitle({ title, count }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex items-baseline justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-extrabold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-xs font-extrabold text-muted tabular-nums",
			children: [count, " ads"]
		})]
	});
}
function cnPress(className) {
	return `${press} ${className}`;
}
//#endregion
export { HomePage as component };
