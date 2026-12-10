import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as SlidersHorizontal, t as X, v as Search } from "../_libs/lucide-react.mjs";
import { n as ListingRow, t as ListingGrid } from "./listing-card-2y3RWjsB.mjs";
import { C as ALL_CITY, D as CONDITIONS, N as categoryLabel, S as cn, T as CATEGORIES, V as queryListings, b as fieldClass, c as Route$8, d as useMarket, g as Field, h as EmptyState, p as BackButton, x as press } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/search-CEE3tRWr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function asNumber(value) {
	if (!value.trim()) return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}
function SearchPage() {
	const params = Route$8.useSearch();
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
	const items = queryListings(listings.filter((listing) => !reported.includes(listing.id) && !listing.flagged), {
		q: params.q,
		category: params.cat || null,
		condition,
		min: asNumber(params.min),
		max: asNumber(params.max),
		sort: params.sort,
		city: params.scope === "all" ? null : city,
		verifiedOnly: params.verified,
		negotiableOnly: params.negotiable
	});
	const filtering = Boolean(params.q || params.cat || params.cond || params.min || params.max || params.scope === "all" || params.verified || params.negotiable);
	const filterPanel = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-semibold text-muted",
				children: "Sort order"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: [
					["new", "Newest"],
					["low", "Price: low"],
					["high", "Price: high"]
				].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterButton, {
					active: params.sort === key,
					onClick: () => update({ sort: key }),
					children: label
				}, key))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-semibold text-muted",
				children: "Location scope"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-1.5 rounded-control bg-paper p-1 border border-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => update({ scope: "city" }),
					className: cn("h-9 rounded-lg text-xs font-semibold transition-colors", params.scope === "city" ? "bg-surface text-navy shadow-card" : "text-muted"),
					children: city === "All India" ? ALL_CITY : city
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => update({ scope: "all" }),
					className: cn("h-9 rounded-lg text-xs font-semibold transition-colors", params.scope === "all" ? "bg-surface text-navy shadow-card" : "text-muted"),
					children: "All India"
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-semibold text-muted",
				children: "Category"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterButton, {
					active: !params.cat,
					onClick: () => update({ cat: "" }),
					children: "All"
				}), CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterButton, {
					active: params.cat === category.slug,
					onClick: () => update({ cat: params.cat === category.slug ? "" : category.slug }),
					children: category.label
				}, category.slug))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-semibold text-muted",
				children: "Condition"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterButton, {
					active: !params.cond,
					onClick: () => update({ cond: "" }),
					children: "Any"
				}), CONDITIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterButton, {
					active: params.cond === item.id,
					onClick: () => update({ cond: params.cond === item.id ? "" : item.id }),
					children: item.label
				}, item.id))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Min ₹",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						inputMode: "numeric",
						value: params.min,
						onChange: (event) => update({ min: event.target.value.replace(/[^\d]/g, "") }),
						className: fieldClass,
						placeholder: "0"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Max ₹",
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
				className: "space-y-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-10 cursor-pointer items-center justify-between rounded-control border border-line bg-paper px-3 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Agency verified only" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: params.verified,
						onChange: (e) => update({ verified: e.target.checked }),
						className: "size-4 accent-navy"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-10 cursor-pointer items-center justify-between rounded-control border border-line bg-paper px-3 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Negotiable price only" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: params.negotiable,
						onChange: (e) => update({ negotiable: e.target.checked }),
						className: "size-4 accent-navy"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: cn(press, "h-10 w-full rounded-control border border-line bg-surface text-xs font-semibold text-ink hover:bg-paper"),
				onClick: () => update({
					cat: "",
					cond: "",
					min: "",
					max: "",
					sort: "new",
					scope: "city",
					verified: false,
					negotiable: false
				}),
				children: "Reset filters"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-surface/95 px-2 py-2.5 backdrop-blur-md md:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mx-auto flex max-w-7xl items-center gap-2",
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-navy" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: input,
									value: params.q,
									onChange: (event) => update({ q: event.target.value }),
									placeholder: "Search smartphones, bikes, 2 BHK, MacBooks…",
									className: cn(fieldClass, "pr-10 pl-10")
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
							className: cn(press, "grid size-11 place-items-center rounded-control border border-line bg-surface text-navy lg:hidden"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-5" })
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-4 py-6 md:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "hidden rounded-card border border-line bg-surface p-5 lg:col-span-3 lg:block lg:self-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-4 text-sm font-bold text-ink",
							children: "Filters"
						}), filterPanel]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "space-y-4 lg:col-span-9",
						children: [
							!filtering && recent.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs font-semibold text-muted",
								children: "Recent searches"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: recent.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => update({ q: term }),
									className: "h-9 rounded-control border border-line bg-surface px-3 text-xs font-semibold text-ink hover:border-navy/40",
									children: term
								}, term))
							})] }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-muted tabular-nums",
									children: [
										items.length,
										" results ·",
										" ",
										params.scope === "all" || city === "All India" ? ALL_CITY : city,
										params.cat ? ` · ${categoryLabel(params.cat)}` : ""
									]
								})
							}),
							items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5 sm:hidden",
								children: items.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingRow, { listing }, listing.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden sm:block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items })
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-6" }),
								title: "No matching ads",
								body: "Try a broader keyword, adjust price bounds, or switch scope to All India."
							})
						]
					})]
				})
			}),
			filtersOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex justify-center bg-ink/40 backdrop-blur-xs lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full w-full flex-col justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sheet-body overflow-y-auto rounded-t-card bg-surface p-5 shadow-sheet",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold",
									children: "Filters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Close filters",
									onClick: () => setFiltersOpen(false),
									className: "grid size-11 place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
								})]
							}),
							filterPanel,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn(press, "mt-4 h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
								onClick: () => setFiltersOpen(false),
								children: [
									"Show ",
									items.length,
									" results"
								]
							})
						]
					})
				})
			}) : null
		]
	});
}
function FilterButton({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-9 rounded-control px-3 text-xs font-semibold whitespace-nowrap transition-colors", active ? "bg-navy text-surface" : "border border-line bg-paper text-ink hover:border-navy/40"),
		children
	});
}
export { SearchPage as component };
