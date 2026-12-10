import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as Heart } from "../_libs/lucide-react.mjs";
import { B as postedAgo, F as conditionLabel, N as categoryLabel, S as cn, _ as PriceTag, d as useMarket, m as CategoryIcon, x as press } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/listing-card-2y3RWjsB.js
var import_jsx_runtime = require_jsx_runtime();
function SaveButton({ id }) {
	const saved = useMarket((state) => state.saved.includes(id));
	const toggleSaved = useMarket((state) => state.toggleSaved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": saved ? "Remove from saved" : "Save ad",
		"aria-pressed": saved,
		onClick: () => toggleSaved(id),
		className: cn(press, "grid size-10 place-items-center rounded-full bg-surface/95 text-ink shadow-card backdrop-blur-sm"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
			className: cn("size-4.5", saved && "fill-navy text-navy"),
			strokeWidth: 1.85
		})
	});
}
function ListingCard({ listing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listing/$id",
			params: { id: listing.id },
			className: "card-elevated block overflow-hidden rounded-card border border-line bg-surface transition-transform duration-150 group-hover:-translate-y-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-4/3 overflow-hidden bg-brand-soft",
				children: [listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: listing.title,
					referrerPolicy: "no-referrer",
					className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center bg-gradient-to-br from-brand-soft to-desk text-navy",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug: listing.category,
						className: "size-9"
					})
				}), listing.status === "sold" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 grid place-items-center bg-ink/50 backdrop-blur-[1px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wider text-surface uppercase",
						children: "Sold"
					})
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5 p-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-[11px] font-semibold text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: categoryLabel(listing.category)
							}),
							listing.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-brand",
								children: "Featured"
							})] }) : null,
							listing.verifiedByAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-navy",
								children: "Verified"
							})] }) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
						listing,
						className: "block text-base text-ink"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "line-clamp-2 text-sm font-semibold leading-snug text-ink",
						children: listing.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-xs text-muted",
						children: [
							listing.area,
							", ",
							listing.city,
							" · ",
							postedAgo(listing.createdAt)
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute top-2.5 right-2.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, { id: listing.id })
		})]
	});
}
function ListingRow({ listing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listing/$id",
			params: { id: listing.id },
			className: "card-elevated flex gap-3.5 rounded-card border border-line bg-surface p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "size-24 shrink-0 overflow-hidden rounded-control bg-brand-soft sm:size-28",
				children: listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: listing.title,
					referrerPolicy: "no-referrer",
					className: "h-full w-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center text-navy",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug: listing.category,
						className: "size-8"
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1 py-0.5 pr-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: categoryLabel(listing.category) }),
							listing.condition ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: conditionLabel(listing.condition) })] }) : null,
							listing.verifiedByAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-navy",
								children: "Agency Verified"
							})] }) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
						listing,
						className: "mt-1 block text-base text-ink"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-0.5 line-clamp-1 text-sm font-semibold text-ink sm:text-base",
						children: listing.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 truncate text-xs text-muted",
						children: [
							listing.area,
							", ",
							listing.city,
							" · ",
							postedAgo(listing.createdAt)
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute top-3 right-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, { id: listing.id })
		})]
	});
}
function ListingGrid({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5",
		children: items.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingCard, { listing }, listing.id))
	});
}
export { ListingRow as n, ListingGrid as t };
