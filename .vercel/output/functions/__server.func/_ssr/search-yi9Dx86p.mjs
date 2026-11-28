import { i as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as SlidersHorizontal, l as Search, t as X } from "../_libs/lucide-react.mjs";
import { C as CONDITIONS, E as categoryLabel, M as queryListings, _ as press, b as ALL_CITY, d as EmptyState, f as Field, g as fieldClass, l as BackButton, s as Route$6, v as cn, x as CATEGORIES, y as useMarket } from "./router-C4hXMhoV.mjs";
import { n as ListingRow } from "./listing-card-BROdutev.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-yi9Dx86p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function asNumber(value) {
	if (!value.trim()) return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}
function SearchPage() {
	const params = Route$6.useSearch();
	const navigate = useNavigate({ from: "/search" });
	const input = (0, import_react.useRef)(null);
	const listings = useMarket((state) => state.listings);
	const reported = useMarket((state) => state.reported);
	const city = useMarket((state) => state.city);
	const recent = useMarket((state) => state.recent);
	const pushRecent = useMarket((state) => state.pushRecent);
	const [filtersOpen, setFiltersOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		input.current?.focus();
	}, []);
	const update = (patch) => {
		navigate({
			search: (prev) => ({
				...prev,
				...patch
			}),
			replace: true
		});
	};
	const condition = CONDITIONS.some((item) => item.id === params.cond) ? params.cond : null;
	const items = queryListings(listings.filter((listing) => !reported.includes(listing.id)), {
		q: params.q,
		category: params.cat || null,
		condition,
		min: asNumber(params.min),
		max: asNumber(params.max),
		sort: params.sort,
		city: params.scope === "all" ? null : city
	});
	const filtering = Boolean(params.q || params.cat || params.cond || params.min || params.max || params.scope === "all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper px-2 py-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex items-center gap-1",
					onSubmit: (event) => {
						event.preventDefault();
						pushRecent(params.q);
						input.current?.blur();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-navy" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: input,
									value: params.q,
									onChange: (event) => update({ q: event.target.value }),
									placeholder: "Search Falcon",
									className: cn(fieldClass, "pr-10 pl-9")
								}),
								params.q ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Clear search",
									onClick: () => update({ q: "" }),
									className: "absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Filters",
							onClick: () => setFiltersOpen(true),
							className: cn(press, "grid size-11 place-items-center rounded-full text-navy"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-5" })
						})
					]
				})
			}),
			!filtering && recent.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-xs font-extrabold tracking-wide text-muted uppercase",
					children: "Recent"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: recent.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => update({ q: term }),
						className: "h-10 rounded-full border border-line bg-surface px-3 text-sm font-bold",
						children: term
					}, term))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 px-4 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-extrabold text-muted",
					children: [
						items.length,
						" ads · ",
						params.scope === "all" || city === "All India" ? ALL_CITY : city,
						params.cat ? ` · ${categoryLabel(params.cat)}` : ""
					]
				}), items.length ? items.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingRow, { listing }, listing.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-7" }),
					title: "No matching ads",
					body: "Try a shorter word, a wider price, or all of India."
				})]
			}),
			filtersOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex justify-center bg-ink/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full w-full max-w-phone flex-col justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sheet-body overflow-y-auto rounded-t-card bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-lg font-extrabold",
									children: "Filters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Close filters",
									onClick: () => setFiltersOpen(false),
									className: "grid size-11 place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-sm font-extrabold",
								children: "Sort"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 flex flex-wrap gap-2",
								children: [
									["new", "Newest"],
									["low", "Price: low"],
									["high", "Price: high"]
								].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: params.sort === key,
									onClick: () => update({ sort: key }),
									children: label
								}, key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-sm font-extrabold",
								children: "Where"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: params.scope === "city",
									onClick: () => update({ scope: "city" }),
									children: city === "All India" ? ALL_CITY : city
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: params.scope === "all",
									onClick: () => update({ scope: "all" }),
									children: "All India"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-sm font-extrabold",
								children: "Category"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: !params.cat,
									onClick: () => update({ cat: "" }),
									children: "Any"
								}), CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: params.cat === category.slug,
									onClick: () => update({ cat: params.cat === category.slug ? "" : category.slug }),
									children: category.label
								}, category.slug))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-sm font-extrabold",
								children: "Condition"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: !params.cond,
									onClick: () => update({ cond: "" }),
									children: "Any"
								}), CONDITIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: params.cond === item.id,
									onClick: () => update({ cond: params.cond === item.id ? "" : item.id }),
									children: item.label
								}, item.id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Min price",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										value: params.min,
										onChange: (event) => update({ min: event.target.value.replace(/[^\d]/g, "") }),
										className: fieldClass,
										placeholder: "0"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Max price",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										value: params.max,
										onChange: (event) => update({ max: event.target.value.replace(/[^\d]/g, "") }),
										className: fieldClass,
										placeholder: "Any"
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: cn(press, "h-12 flex-1 rounded-control border border-line font-extrabold"),
									onClick: () => update({
										cat: "",
										cond: "",
										min: "",
										max: "",
										sort: "new",
										scope: "city"
									}),
									children: "Clear"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: cn(press, "h-12 flex-1 rounded-control bg-navy font-extrabold text-surface"),
									onClick: () => setFiltersOpen(false),
									children: ["Show ", items.length]
								})]
							})
						]
					})
				})
			}) : null
		]
	});
}
function Chip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 rounded-full px-3 text-sm font-extrabold", active ? "bg-navy text-surface" : "border border-line bg-paper text-ink"),
		children
	});
}
//#endregion
export { SearchPage as component };
