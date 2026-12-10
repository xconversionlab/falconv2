import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ListingGrid } from "./listing-card-2y3RWjsB.mjs";
import { D as CONDITIONS, N as categoryLabel, S as cn, T as CATEGORIES, V as queryListings, d as useMarket, h as EmptyState, m as CategoryIcon, o as Route$6, v as ScreenHeader } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._slug-grEyE-Ex.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryPage() {
	const { slug } = Route$6.useParams();
	const known = CATEGORIES.some((category) => category.slug === slug);
	const listings = useMarket((state) => state.listings);
	const reported = useMarket((state) => state.reported);
	const city = useMarket((state) => state.city);
	const [sort, setSort] = (0, import_react.useState)("new");
	const [condition, setCondition] = (0, import_react.useState)("");
	const items = queryListings(listings.filter((listing) => !reported.includes(listing.id)), {
		category: slug,
		city: city === "All India" ? null : city,
		sort,
		condition: condition || null
	});
	if (!known) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
				slug: "mobiles",
				className: "size-7"
			}),
			title: "No such category",
			body: "Pick a category from the marketplace home."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: categoryLabel(slug) })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-3 md:flex-row md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "hidden text-2xl font-bold text-ink md:block",
					children: categoryLabel(slug)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-muted",
					children: [
						city === "All India" ? "All India" : city,
						" · ",
						items.length,
						" ads"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-scrollbar flex gap-2 overflow-x-auto pb-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
							active: sort === "new",
							onClick: () => setSort("new"),
							children: "Newest"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
							active: sort === "low",
							onClick: () => setSort("low"),
							children: "Price ↑"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
							active: sort === "high",
							onClick: () => setSort("high"),
							children: "Price ↓"
						}),
						CONDITIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
							active: condition === item.id,
							onClick: () => setCondition((current) => current === item.id ? "" : item.id),
							children: item.label
						}, item.id))
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug,
						className: "size-7"
					}),
					title: "No ads here",
					body: "Try another condition, or switch your city filter."
				})
			})]
		})]
	});
}
function FilterChip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors", active ? "bg-navy text-surface" : "border border-line bg-surface text-ink hover:bg-paper"),
		children
	});
}
export { CategoryPage as component };
