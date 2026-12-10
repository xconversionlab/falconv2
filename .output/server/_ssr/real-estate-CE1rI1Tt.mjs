import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Plus, O as Map, R as Heart, W as Compass, X as CircleCheck, k as MapPin, m as ShieldCheck, ot as Building2, rt as Calendar, t as X, v as Search } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as CITIES, G as MEDIA, H as queryProperties, S as cn, b as fieldClass, d as useMarket, f as Avatar, g as Field, h as EmptyState, v as ScreenHeader, w as BROKERS, x as press, z as formatPropertyPrice } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/real-estate-CE1rI1Tt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RealEstatePage() {
	const properties = useMarket((s) => s.properties);
	const savedProperties = useMarket((s) => s.savedProperties);
	const toggleSavedProperty = useMarket((s) => s.toggleSavedProperty);
	const siteVisits = useMarket((s) => s.siteVisits);
	const updateSiteVisitStatus = useMarket((s) => s.updateSiteVisitStatus);
	const addProperty = useMarket((s) => s.addProperty);
	const city = useMarket((s) => s.city);
	const setLocationOpen = useMarket((s) => s.setLocationOpen);
	const [tab, setTab] = (0, import_react.useState)("browse");
	const [viewMode, setViewMode] = (0, import_react.useState)("split");
	const [q, setQ] = (0, import_react.useState)("");
	const [intent, setIntent] = (0, import_react.useState)("");
	const [propType, setPropType] = (0, import_react.useState)("");
	const [furnishing, setFurnishing] = (0, import_react.useState)("");
	const [minBeds, setMinBeds] = (0, import_react.useState)(null);
	const [verifiedOnly, setVerifiedOnly] = (0, import_react.useState)(false);
	const [selectedId, setSelectedId] = (0, import_react.useState)(properties[0]?.id ?? "");
	const [postOpen, setPostOpen] = (0, import_react.useState)(false);
	const filtered = queryProperties(properties, {
		q,
		intent,
		type: propType,
		city: city === "All India" ? void 0 : city,
		furnishing,
		minBeds,
		verifiedOnly
	});
	const mapItems = filtered.length ? filtered : queryProperties(properties, {
		intent,
		type: propType
	});
	const selectedProp = mapItems.find((p) => p.id === selectedId) ?? mapItems[0] ?? properties[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
					title: "Falcon Real Estate",
					right: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPostOpen(true),
						className: "inline-flex h-9 items-center gap-1 rounded-control bg-navy px-3 text-xs font-semibold text-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" }), " List"]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl space-y-6 px-4 py-5 md:px-6 md:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-navy",
								children: "Residential · Commercial · Land · Prototype Inventory"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
								children: "Falcon Real Estate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Verified listings, interactive city map discovery, RERA broker profiles, and instant site-visit scheduling."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex rounded-control border border-line bg-surface p-1",
								children: [
									["browse", "Explore"],
									["brokers", "Brokers"],
									["visits", `Visits (${siteVisits.length})`]
								].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setTab(id),
									className: cn("h-9 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-colors", tab === id ? "bg-navy text-surface" : "text-muted hover:text-ink"),
									children: label
								}, id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPostOpen(true),
								className: cn(press, "hidden h-11 items-center gap-1.5 rounded-control bg-navy px-4 text-sm font-semibold text-surface md:inline-flex"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " List property"]
							})]
						})]
					}),
					tab === "browse" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-card border border-line bg-surface p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 md:flex-row md:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: q,
											onChange: (e) => setQ(e.target.value),
											placeholder: "Search locality, project, RERA ID, or city…",
											className: cn(fieldClass, "pl-10")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setLocationOpen(true),
										className: "inline-flex h-11 items-center gap-2 rounded-control border border-line bg-paper px-3.5 text-xs font-semibold text-ink whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-navy" }), city]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex rounded-control border border-line bg-paper p-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setViewMode("split"),
											className: cn("inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold", viewMode === "split" ? "bg-surface text-navy shadow-card" : "text-muted"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map, { className: "size-3.5" }), " Map + List"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setViewMode("grid"),
											className: cn("inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold", viewMode === "grid" ? "bg-surface text-navy shadow-card" : "text-muted"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-3.5" }), " Grid"]
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [
											["", "All intents"],
											["buy", "Buy"],
											["rent", "Rent"],
											["lease", "Lease"]
										].map(([val, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
											active: intent === val,
											onClick: () => setIntent(val),
											children: label
										}, label))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-line",
										"aria-hidden": "true",
										children: "|"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [
											["", "All types"],
											["residential", "Residential"],
											["commercial", "Commercial"],
											["land", "Land"]
										].map(([val, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
											active: propType === val,
											onClick: () => setPropType(val),
											children: label
										}, label))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-line",
										"aria-hidden": "true",
										children: "|"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Minimum bedrooms",
										value: minBeds ?? "",
										onChange: (e) => setMinBeds(e.target.value ? Number(e.target.value) : null),
										className: "h-9 rounded-control border border-line bg-paper px-2.5 text-xs font-semibold text-ink",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Any BHK"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "2",
												children: "2+ BHK"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "3",
												children: "3+ BHK"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "4",
												children: "4+ BHK"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Furnishing",
										value: furnishing,
										onChange: (e) => setFurnishing(e.target.value),
										className: "h-9 rounded-control border border-line bg-paper px-2.5 text-xs font-semibold text-ink",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Any furnishing"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "furnished",
												children: "Furnished"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "semi-furnished",
												children: "Semi-furnished"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "unfurnished",
												children: "Unfurnished"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex h-9 cursor-pointer items-center gap-2 rounded-control border border-line bg-paper px-3 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: verifiedOnly,
											onChange: (e) => setVerifiedOnly(e.target.checked),
											className: "size-3.5 accent-navy"
										}), "RERA verified"]
									})
								]
							})]
						}),
						filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-6 text-sm text-muted",
							children: [
								"No properties match your filters in ",
								city,
								".",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setIntent("");
										setPropType("");
										setFurnishing("");
										setMinBeds(null);
										setVerifiedOnly(false);
										setQ("");
									},
									className: "font-semibold text-navy underline",
									children: "Reset filters"
								})
							]
						}) : null,
						viewMode === "split" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3 lg:col-span-5 lg:sticky lg:top-20 lg:self-start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative overflow-hidden rounded-card border border-line bg-[#edf3f8]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-line bg-surface/90 px-4 py-2.5 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 font-semibold text-navy",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "size-4" }), " Map Discovery"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-muted tabular-nums",
												children: [mapItems.length, " pinned"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative aspect-square w-full sm:aspect-4/3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 100 100",
												className: "h-full w-full",
												role: "img",
												"aria-label": "Interactive property discovery map",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
														id: "mapgrid",
														width: "10",
														height: "10",
														patternUnits: "userSpaceOnUse",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															d: "M 10 0 L 0 0 0 10",
															fill: "none",
															stroke: "#d7e2ec",
															strokeWidth: "0.3"
														})
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
														width: "100",
														height: "100",
														fill: "url(#mapgrid)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														d: "M 38 10 L 58 14 L 74 28 L 78 46 L 62 66 L 51 90 L 42 88 L 32 68 L 22 52 L 24 30 Z",
														fill: "#ffffff",
														stroke: "#c5d4e2",
														strokeWidth: "0.8"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														d: "M 43 26 L 24 58 L 46 74 L 54 79 L 51 62 L 43 26",
														fill: "none",
														stroke: "#0099b8",
														strokeOpacity: "0.25",
														strokeWidth: "0.6",
														strokeDasharray: "1.5 1.5"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: "44",
														y: "21",
														fontSize: "2.8",
														fill: "#55657a",
														fontWeight: "600",
														children: "Delhi NCR"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: "15",
														y: "57",
														fontSize: "2.8",
														fill: "#55657a",
														fontWeight: "600",
														children: "Mumbai"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: "29",
														y: "65",
														fontSize: "2.8",
														fill: "#55657a",
														fontWeight: "600",
														children: "Pune"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: "53",
														y: "60",
														fontSize: "2.8",
														fill: "#55657a",
														fontWeight: "600",
														children: "Hyderabad"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: "41",
														y: "80",
														fontSize: "2.8",
														fill: "#55657a",
														fontWeight: "600",
														children: "Bengaluru"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: "56",
														y: "81",
														fontSize: "2.8",
														fill: "#55657a",
														fontWeight: "600",
														children: "Chennai"
													})
												]
											}), mapItems.map((prop) => {
												const active = selectedProp?.id === prop.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setSelectedId(prop.id),
													style: {
														left: `${prop.mapX}%`,
														top: `${prop.mapY}%`
													},
													className: cn("absolute -translate-x-1/2 -translate-y-1/2 rounded-control px-2 py-1 font-mono text-[11px] font-semibold shadow-card transition-transform", active ? "z-20 scale-110 bg-navy text-surface ring-2 ring-surface" : "z-10 border border-line bg-surface text-ink hover:z-20 hover:scale-105"),
													children: formatPropertyPrice(prop)
												}, prop.id);
											})]
										}),
										selectedProp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "border-t border-line bg-surface p-3.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: selectedProp.images[0],
													alt: selectedProp.title,
													referrerPolicy: "no-referrer",
													className: "size-20 shrink-0 rounded-control object-cover"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 flex-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] font-semibold text-muted capitalize",
															children: [
																selectedProp.type,
																" · ",
																selectedProp.intent,
																" · ",
																selectedProp.city
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-mono text-base font-bold text-navy tabular-nums",
															children: formatPropertyPrice(selectedProp)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "truncate text-sm font-semibold text-ink",
															children: selectedProp.title
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
															to: "/property/$id",
															params: { id: selectedProp.id },
															className: "mt-1 inline-block text-xs font-bold text-navy underline",
															children: "View details & book site visit"
														})
													]
												})]
											})
										}) : null
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2 lg:col-span-7",
								children: (filtered.length ? filtered : properties).map((prop) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PropertyCard, {
									property: prop,
									saved: savedProperties.includes(prop.id),
									selected: selectedProp?.id === prop.id,
									onSelect: () => setSelectedId(prop.id),
									onToggleSave: () => toggleSavedProperty(prop.id)
								}, prop.id))
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
							children: filtered.map((prop) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PropertyCard, {
								property: prop,
								saved: savedProperties.includes(prop.id),
								selected: false,
								onSelect: () => setSelectedId(prop.id),
								onToggleSave: () => toggleSavedProperty(prop.id)
							}, prop.id))
						})
					] }) : null,
					tab === "brokers" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: Object.values(BROKERS).map((broker) => {
							const count = properties.filter((p) => p.brokerId === broker.id).length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: broker.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-base font-bold text-ink",
												children: broker.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-medium text-muted",
												children: [
													broker.agencyName,
													" · ",
													broker.city
												]
											})] })]
										}), broker.verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-navy",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), " RERA Verified"]
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-muted",
										children: broker.bio
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted",
												children: "Rating"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-mono font-bold text-ink tabular-nums",
												children: [broker.rating, " / 5.0"]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted",
												children: "Closed deals"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono font-bold text-ink tabular-nums",
												children: broker.closedDeals
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted",
												children: "Live units"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono font-bold text-ink tabular-nums",
												children: count
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 font-mono text-[11px] text-muted",
										children: ["RERA Reg: ", broker.reraReg]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `tel:${broker.phone.replace(/\s/g, "")}`,
										className: cn(press, "inline-flex h-10 flex-1 items-center justify-center rounded-control border border-line text-xs font-semibold text-ink"),
										children: ["Call ", broker.phone]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setTab("browse");
											setQ(broker.city);
										},
										className: cn(press, "h-10 flex-1 rounded-control bg-navy text-xs font-semibold text-surface"),
										children: [
											"View ",
											broker.city,
											" listings"
										]
									})]
								})]
							}, broker.id);
						})
					}) : null,
					tab === "visits" ? siteVisits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-6" }),
						title: "No site visits scheduled",
						body: "Open any property listing to schedule an in-person or video walkthrough with its verified broker."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: siteVisits.map((visit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-4 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-muted capitalize",
									children: [
										visit.mode.replace("-", " "),
										" ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn(visit.status === "scheduled" ? "text-navy" : visit.status === "completed" ? "text-emerald-700" : "text-red-700"),
											children: visit.status
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/property/$id",
									params: { id: visit.propertyId },
									className: "mt-0.5 block text-base font-bold text-ink hover:underline",
									children: visit.propertyTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-mono text-xs text-muted tabular-nums",
									children: [
										visit.date,
										" at ",
										visit.slot,
										" · Broker: ",
										visit.brokerName
									]
								})
							] }), visit.status === "scheduled" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										updateSiteVisitStatus(visit.id, "completed");
										toast.success("Visit marked completed");
									},
									className: "inline-flex h-10 items-center gap-1.5 rounded-control bg-navy px-3.5 text-xs font-semibold text-surface",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), " Mark visited"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										updateSiteVisitStatus(visit.id, "cancelled");
										toast("Visit cancelled");
									},
									className: "h-10 rounded-control border border-line px-3.5 text-xs font-semibold text-muted hover:text-ink",
									children: "Cancel"
								})]
							}) : null]
						}, visit.id))
					}) : null
				]
			}),
			postOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostPropertyModal, {
				onClose: () => setPostOpen(false),
				onSubmit: (draft) => {
					const id = addProperty(draft);
					setSelectedId(id);
					setPostOpen(false);
					toast.success("Prototype property published");
				}
			}) : null
		]
	});
}
function PropertyCard({ property, saved, selected, onSelect, onToggleSave }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("card-elevated group relative overflow-hidden rounded-card border bg-surface", selected ? "border-navy ring-1 ring-navy/20" : "border-line"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/property/$id",
			params: { id: property.id },
			onClick: onSelect,
			className: "block",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative aspect-4/3 overflow-hidden bg-brand-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: property.images[0] || MEDIA.estateModernVilla,
					alt: property.title,
					referrerPolicy: "no-referrer",
					className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-muted capitalize",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: property.type }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: property.intent }),
							property.verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-navy",
								children: "RERA Verified"
							})] }) : null,
							property.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-brand",
								children: "Featured"
							})] }) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-lg font-bold text-ink tabular-nums",
						children: formatPropertyPrice(property)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "line-clamp-1 text-sm font-bold text-ink",
						children: property.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-xs text-muted",
						children: [
							property.locality,
							", ",
							property.city
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xs text-muted tabular-nums",
						children: [
							property.areaSqFt.toLocaleString("en-IN"),
							" sq.ft",
							property.bedrooms ? ` · ${property.bedrooms} BHK` : "",
							property.furnishing !== "na" ? ` · ${property.furnishing}` : ""
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": saved ? "Remove saved property" : "Save property",
			onClick: onToggleSave,
			className: cn(press, "absolute top-2.5 right-2.5 grid size-10 place-items-center rounded-full bg-surface/95 shadow-card backdrop-blur-sm"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4.5", saved && "fill-navy text-navy") })
		})]
	});
}
function FilterChip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-9 rounded-control px-3 text-xs font-semibold whitespace-nowrap transition-colors", active ? "bg-navy text-surface" : "border border-line bg-paper text-ink hover:border-navy/40"),
		children
	});
}
function PostPropertyModal({ onClose, onSubmit }) {
	const [title, setTitle] = (0, import_react.useState)("");
	const [type, setType] = (0, import_react.useState)("residential");
	const [intent, setIntent] = (0, import_react.useState)("buy");
	const [price, setPrice] = (0, import_react.useState)("18500000");
	const [areaSqFt, setAreaSqFt] = (0, import_react.useState)("1650");
	const [bedrooms, setBedrooms] = (0, import_react.useState)("3");
	const [city, setCity] = (0, import_react.useState)("Mumbai");
	const [locality, setLocality] = (0, import_react.useState)("Worli Sea Face");
	const [furnishing, setFurnishing] = (0, import_react.useState)("semi-furnished");
	const [description, setDescription] = (0, import_react.useState)("");
	const imageMap = {
		residential: MEDIA.estateModernVilla,
		commercial: MEDIA.estateCommercialTower,
		land: MEDIA.estateLandPlot
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-xs md:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-card bg-surface shadow-sheet md:rounded-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-14 items-center justify-between border-b border-line px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-bold text-ink",
					children: "List a property (Prototype)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "grid size-10 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "min-h-0 flex-1 space-y-3.5 overflow-y-auto p-5",
				onSubmit: (e) => {
					e.preventDefault();
					if (title.trim().length < 5) {
						toast("Enter a descriptive property title");
						return;
					}
					onSubmit({
						title: title.trim(),
						type,
						intent,
						price: Math.max(1e3, Number(price) || 1e6),
						areaSqFt: Math.max(100, Number(areaSqFt) || 1e3),
						bedrooms: type === "residential" ? Number(bedrooms) || 2 : null,
						bathrooms: type === "land" ? null : 2,
						furnishing: type === "land" ? "na" : furnishing,
						city,
						locality: locality.trim() || city,
						mapX: 30 + Math.floor(Math.random() * 35),
						mapY: 30 + Math.floor(Math.random() * 45),
						reraId: `DEMO-${Math.floor(1e4 + Math.random() * 89999)}`,
						brokerId: "b_aravind",
						images: [imageMap[type]],
						amenities: [
							"Verified title",
							"Dedicated parking",
							"24x7 security"
						],
						description: description.trim() || "Prototype property listing submitted via Falcon Real Estate board."
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Property title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "e.g. Sunlit 3 BHK Corner Apartment",
							className: fieldClass,
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: type,
								onChange: (e) => setType(e.target.value),
								className: fieldClass,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "residential",
										children: "Residential"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "commercial",
										children: "Commercial"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "land",
										children: "Land"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Intent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: intent,
								onChange: (e) => setIntent(e.target.value),
								className: fieldClass,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "buy",
										children: "Sell / Buy"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "rent",
										children: "Rent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "lease",
										children: "Lease"
									})
								]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: intent === "buy" ? "Price (₹)" : "Monthly rent / lease (₹)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								inputMode: "numeric",
								value: price,
								onChange: (e) => setPrice(e.target.value.replace(/[^\d]/g, "")),
								className: fieldClass,
								required: true
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Area (sq.ft)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								inputMode: "numeric",
								value: areaSqFt,
								onChange: (e) => setAreaSqFt(e.target.value.replace(/[^\d]/g, "")),
								className: fieldClass,
								required: true
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "City",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: city,
								onChange: (e) => setCity(e.target.value),
								className: fieldClass,
								children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Locality",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: locality,
								onChange: (e) => setLocality(e.target.value),
								className: fieldClass,
								required: true
							})
						})]
					}),
					type !== "land" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [type === "residential" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Bedrooms (BHK)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								inputMode: "numeric",
								value: bedrooms,
								onChange: (e) => setBedrooms(e.target.value.replace(/[^\d]/g, "")),
								className: fieldClass
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Furnishing",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: furnishing,
								onChange: (e) => setFurnishing(e.target.value),
								className: fieldClass,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "furnished",
										children: "Furnished"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "semi-furnished",
										children: "Semi-furnished"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "unfurnished",
										children: "Unfurnished"
									})
								]
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Highlights & description",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: description,
							onChange: (e) => setDescription(e.target.value),
							className: cn(fieldClass, "h-24 resize-none py-2.5"),
							placeholder: "Orientation, possession status, access roads, amenities…"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: cn(press, "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
						children: "Publish to Real Estate board"
					})
				]
			})]
		})
	});
}
export { RealEstatePage as component };
