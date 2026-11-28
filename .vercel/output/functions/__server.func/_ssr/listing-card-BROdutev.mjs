import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { y as Heart } from "../_libs/lucide-react.mjs";
import { E as categoryLabel, _ as press, j as postedAgo, p as PriceTag, u as CategoryIcon, v as cn, y as useMarket } from "./router-C4hXMhoV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listing-card-BROdutev.js
var import_jsx_runtime = require_jsx_runtime();
function SaveButton({ id }) {
	const saved = useMarket((state) => state.saved.includes(id));
	const toggleSaved = useMarket((state) => state.toggleSaved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": saved ? "Remove from saved" : "Save ad",
		"aria-pressed": saved,
		onClick: () => toggleSaved(id),
		className: cn(press, "grid size-10 place-items-center rounded-full bg-surface text-ink shadow-sheet"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
			className: cn("size-5", saved && "fill-navy text-navy"),
			strokeWidth: 1.75
		})
	});
}
function ListingCard({ listing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listing/$id",
			params: { id: listing.id },
			className: "block overflow-hidden rounded-card border border-line bg-surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-4/3 bg-brand-soft",
				children: [listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: "",
					className: "h-full w-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center text-navy",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug: listing.category,
						className: "size-10"
					})
				}), listing.status === "sold" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute bottom-2 left-2 rounded-full bg-ink px-2 py-0.5 text-xs font-extrabold text-surface",
					children: "Sold"
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-0.5 p-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
						listing,
						className: "block text-base text-ink"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "line-clamp-2 text-sm font-bold leading-snug",
						children: listing.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-xs font-semibold text-muted",
						children: [
							listing.area,
							", ",
							listing.city
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-muted",
						children: postedAgo(listing.createdAt)
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute top-2 right-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, { id: listing.id })
		})]
	});
}
function ListingRow({ listing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listing/$id",
			params: { id: listing.id },
			className: "flex gap-3 rounded-card border border-line bg-surface p-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "size-24 shrink-0 overflow-hidden rounded-control bg-brand-soft",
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
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1 py-0.5 pr-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
						listing,
						className: "text-base text-ink"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-0.5 line-clamp-2 text-sm font-bold leading-snug",
						children: listing.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 truncate text-xs font-semibold text-muted",
						children: [
							categoryLabel(listing.category),
							" · ",
							listing.area
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-muted",
						children: [
							listing.city,
							" · ",
							postedAgo(listing.createdAt)
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute top-2 right-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, { id: listing.id })
		})]
	});
}
function ListingGrid({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-3",
		children: items.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingCard, { listing }, listing.id))
	});
}
//#endregion
export { ListingRow as n, ListingGrid as t };
