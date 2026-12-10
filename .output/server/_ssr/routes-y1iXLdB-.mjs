import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ChevronDown, H as Crown, R as Heart, ft as ArrowRight, k as MapPin, m as ShieldCheck, ot as Building2, v as Search, z as Handshake } from "../_libs/lucide-react.mjs";
import { t as ListingGrid } from "./listing-card-2y3RWjsB.mjs";
import { G as MEDIA, T as CATEGORIES, V as queryListings, _ as PriceTag, d as useMarket, m as CategoryIcon, x as press } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-y1iXLdB-.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const city = useMarket((state) => state.city);
	const listings = useMarket((state) => state.listings);
	const reported = useMarket((state) => state.reported);
	const properties = useMarket((state) => state.properties);
	const setLocationOpen = useMarket((state) => state.setLocationOpen);
	const board = listings.filter((listing) => !reported.includes(listing.id) && !listing.flagged);
	const local = queryListings(board, {
		city: city === "All India" ? null : city,
		sort: "new"
	});
	const away = city === "All India" ? [] : queryListings(board, { sort: "new" }).filter((listing) => listing.city !== city);
	const featured = [...board].filter((l) => l.featured || l.verifiedByAgency).sort((a, b) => b.views - a.views).slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-20 border-b border-line bg-surface/95 px-4 py-2.5 backdrop-blur-md md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-lg font-extrabold tracking-tight text-navy",
						children: "Falcon"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setLocationOpen(true),
						className: "flex min-h-10 items-center gap-1 text-left text-xs font-semibold text-navy truncate",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: city
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3.5 shrink-0" })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/search",
						search: {
							q: "",
							cat: "",
							sort: "new",
							cond: "",
							min: "",
							max: "",
							scope: "city",
							verified: false,
							negotiable: false
						},
						"aria-label": "Search Falcon",
						className: "grid size-11 place-items-center rounded-full text-ink",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/saved",
						"aria-label": "Saved ads",
						className: "grid size-11 place-items-center rounded-full text-ink",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" })
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl space-y-8 px-4 pt-4 md:px-6 md:pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid items-stretch gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between rounded-card border border-line bg-surface p-6 lg:col-span-7 lg:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold tracking-wide text-navy",
									children: "Trusted commerce · Real estate · Partner network"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setLocationOpen(true),
									className: "hidden items-center gap-1.5 rounded-control border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-desk md:inline-flex",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-navy" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: city }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3.5 text-muted" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 max-w-2xl text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl",
								children: "Buy, sell, lease, and source across India with verified local trust."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base",
								children: "Pre-owned goods, RERA-listed properties, authorized Falcon Agency inspections, and priority memberships in one unified platform."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/search",
								search: {
									q: "",
									cat: "",
									sort: "new",
									cond: "",
									min: "",
									max: "",
									scope: "city",
									verified: false,
									negotiable: false
								},
								className: "flex h-12 items-center gap-3 rounded-control border border-line bg-paper px-4 text-sm font-medium text-muted transition-colors hover:border-navy/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 shrink-0 text-navy" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											"Search mobiles, 2 BHK flats, SUVs, laptops in ",
											city,
											"…"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-auto hidden text-xs font-semibold text-navy sm:inline",
										children: "Advanced search"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerticalTile, {
										to: "/real-estate",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4 text-navy" }),
										title: "Real Estate",
										meta: `${properties.length} properties`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerticalTile, {
										to: "/agency",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "size-4 text-navy" }),
										title: "Falcon Agency",
										meta: "Partner desk"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerticalTile, {
										to: "/premium",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-4 text-navy" }),
										title: "Premium Plans",
										meta: "Elite & Boosts"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerticalTile, {
										to: "/admin",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-navy" }),
										title: "Admin Console",
										meta: "Operations"
									})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/real-estate",
						className: "group relative hidden overflow-hidden rounded-card border border-line bg-ink lg:col-span-5 lg:block",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: MEDIA.estateModernVilla,
								alt: "Featured coastal residence in Mumbai",
								referrerPolicy: "no-referrer",
								className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-x-0 bottom-0 p-6 text-surface",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-brand-soft",
										children: "Falcon Real Estate · RERA Verified"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-1 text-xl font-bold tracking-tight",
										children: "Explore residential, commercial & land inventory"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-surface",
										children: ["Open map discovery ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold tracking-tight text-ink",
						children: "Browse categories"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/search",
						search: {
							q: "",
							cat: "",
							sort: "new",
							cond: "",
							min: "",
							max: "",
							scope: "all",
							verified: false,
							negotiable: false
						},
						className: "text-xs font-semibold text-navy hover:underline",
						children: "All India catalog"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-3",
					children: CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/category/$slug",
						params: { slug: category.slug },
						className: cnPress("flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-2.5 text-center transition-colors hover:border-navy/40"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-control bg-brand-soft text-navy",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
								slug: category.slug,
								className: "size-5"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-full truncate text-[11px] font-semibold text-ink",
							children: category.label
						})]
					}, category.slug))
				})] }),
				featured.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold tracking-tight text-ink",
						children: "Featured & agency-inspected"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Priority placement and partner-verified stock"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/premium",
						className: "text-xs font-semibold text-navy hover:underline whitespace-nowrap",
						children: "Boost an ad"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar flex gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible",
					children: featured.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedCard, { listing }, listing.id))
				})] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: city === "All India" ? "Fresh across India" : `Fresh in ${city}`,
					count: local.length
				}), local.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: local }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-line bg-surface p-6 text-sm text-muted",
					children: [
						"No active ads in ",
						city,
						" yet.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLocationOpen(true),
							className: "font-semibold text-navy underline",
							children: "Switch city"
						}),
						" ",
						"or browse listings further away below."
					]
				})] }),
				away.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Available across other cities",
					count: away.length
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: away })] }) : null
			]
		})]
	});
}
function VerticalTile({ to, icon, title, meta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: cnPress("flex flex-col justify-between rounded-control border border-line bg-paper p-3 transition-colors hover:border-navy/40 hover:bg-surface"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 text-muted" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xs font-bold text-ink",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-[11px] text-muted",
				children: meta
			})]
		})]
	});
}
function FeaturedCard({ listing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/listing/$id",
		params: { id: listing.id },
		className: "group w-44 shrink-0 overflow-hidden rounded-card border border-line bg-surface lg:w-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative aspect-4/3 overflow-hidden bg-brand-soft",
			children: listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: listing.images[0],
				alt: listing.title,
				referrerPolicy: "no-referrer",
				className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-full place-items-center text-navy",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
					slug: listing.category,
					className: "size-8"
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
					listing,
					className: "block text-sm text-ink"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 line-clamp-1 text-xs font-semibold text-ink",
					children: listing.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 truncate text-[11px] text-muted",
					children: listing.city
				})
			]
		})]
	});
}
function SectionTitle({ title, count }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex items-baseline justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-bold tracking-tight text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-mono text-xs font-medium text-muted tabular-nums",
			children: [
				count,
				" ",
				count === 1 ? "ad" : "ads"
			]
		})]
	});
}
function cnPress(className) {
	return `${press} ${className}`;
}
export { HomePage as component };
