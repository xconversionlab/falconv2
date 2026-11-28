import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as CONDITIONS, E as categoryLabel, M as queryListings, a as Route$4, d as EmptyState, m as ScreenHeader, u as CategoryIcon, v as cn, x as CATEGORIES, y as useMarket } from "./router-C4hXMhoV.mjs";
import { t as ListingGrid } from "./listing-card-BROdutev.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/category._slug-oYCGLeRe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryPage() {
	const { slug } = Route$4.useParams();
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
	if (!known) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
			slug: "mobiles",
			className: "size-7"
		}),
		title: "No such category",
		body: "Pick a category from the home board."
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: categoryLabel(slug) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-scrollbar flex gap-2 overflow-x-auto px-4 py-3",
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-3 text-xs font-extrabold text-muted",
					children: [
						city === "All India" ? "All India" : city,
						" · ",
						items.length,
						" ads"
					]
				}), items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug,
						className: "size-7"
					}),
					title: "No ads here",
					body: "Try another condition, or switch the city from the home screen."
				})]
			})
		]
	});
}
function FilterChip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 shrink-0 rounded-full px-3 text-sm font-extrabold", active ? "bg-navy text-surface" : "bg-surface text-ink border border-line"),
		children
	});
}
//#endregion
export { CategoryPage as component };
