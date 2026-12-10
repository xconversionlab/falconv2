import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as Heart, X as CircleCheck, b as Rocket, h as Share2, k as MapPin, m as ShieldCheck, ot as Building2, rt as Calendar, w as Phone } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { B as postedAgo, G as MEDIA, L as formatInr, S as cn, b as fieldClass, d as useMarket, f as Avatar, g as Field, p as BackButton, r as Route$2, w as BROKERS, x as press, z as formatPropertyPrice } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/property._id-DZoIxNaV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TIME_SLOTS = [
	"10:00 AM",
	"11:30 AM",
	"02:30 PM",
	"05:00 PM"
];
function PropertyDetailPage() {
	const { id } = Route$2.useParams();
	const navigate = useNavigate();
	const property = useMarket((s) => s.properties.find((p) => p.id === id));
	const saved = useMarket((s) => s.savedProperties.includes(id));
	const toggleSavedProperty = useMarket((s) => s.toggleSavedProperty);
	const bookSiteVisit = useMarket((s) => s.bookSiteVisit);
	const addToCart = useMarket((s) => s.addToCart);
	const featuredFee = useMarket((s) => s.platformSettings.featuredFeeInr);
	const profile = useMarket((s) => s.profile);
	const [photoIdx, setPhotoIdx] = (0, import_react.useState)(0);
	const [date, setDate] = (0, import_react.useState)("2026-12-14");
	const [slot, setSlot] = (0, import_react.useState)(TIME_SLOTS[0]);
	const [mode, setMode] = (0, import_react.useState)("in-person");
	const [visitorName, setVisitorName] = (0, import_react.useState)(profile.name);
	const [visitorPhone, setVisitorPhone] = (0, import_react.useState)(profile.phone);
	const [bookedId, setBookedId] = (0, import_react.useState)(null);
	if (!property) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-sm font-semibold text-muted",
			children: "Property listing not found."
		})]
	});
	const broker = BROKERS[property.brokerId] ?? Object.values(BROKERS)[0];
	const images = property.images.length ? property.images : [MEDIA.estateModernVilla];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Share property",
						onClick: () => {
							navigator.clipboard.writeText(window.location.href);
							toast("Property link copied");
						},
						className: cn(press, "grid size-11 place-items-center rounded-full border border-line bg-surface"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": saved ? "Remove saved property" : "Save property",
						onClick: () => toggleSavedProperty(property.id),
						className: cn(press, "grid size-11 place-items-center rounded-full border border-line bg-surface"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4.5", saved && "fill-navy text-navy") })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 lg:col-span-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-card border border-line bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: images[photoIdx] ?? images[0],
							alt: property.title,
							referrerPolicy: "no-referrer",
							className: "h-72 w-full object-cover sm:h-96"
						}), images.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2 border-t border-line bg-surface p-2.5",
							children: images.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPhotoIdx(i),
								className: cn("h-14 w-20 overflow-hidden rounded-control border-2", photoIdx === i ? "border-navy" : "border-transparent opacity-70"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src,
									alt: "",
									className: "h-full w-full object-cover"
								})
							}, src))
						}) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-card border border-line bg-surface p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-muted capitalize",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: property.type }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: property.intent }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: postedAgo(property.createdAt) }),
									property.verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-navy",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5" }),
											" RERA ",
											property.reraId
										]
									})] }) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 text-2xl font-extrabold tracking-tight text-ink",
								children: property.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 flex items-center gap-1.5 text-sm text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-navy" }),
									property.locality,
									", ",
									property.city
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Price"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-base font-bold text-navy tabular-nums",
										children: formatPropertyPrice(property)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Built-up / Plot"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-base font-bold text-ink tabular-nums",
										children: [property.areaSqFt.toLocaleString("en-IN"), " sq.ft"]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Configuration"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-ink",
										children: property.bedrooms ? `${property.bedrooms} BHK` : property.type
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Furnishing"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-ink capitalize",
										children: property.furnishing === "na" ? "Demarcated Land" : property.furnishing
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-sm font-bold text-ink",
								children: "Property overview"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-ink/90",
								children: property.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 text-sm font-bold text-ink",
								children: "Key amenities & specifications"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 grid grid-cols-2 gap-2 text-xs font-medium text-ink",
								children: property.amenities.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5 shrink-0 text-brand" }), a]
								}, a))
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5 lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "flex items-center gap-2 text-base font-bold text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-4 text-navy" }), " Schedule a site visit"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-muted",
									children: "Free prototype booking"
								})]
							}), bookedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-3 rounded-control border border-line bg-brand-soft p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-navy",
										children: "Site visit confirmed"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-ink",
										children: [
											date,
											" at ",
											slot,
											" (",
											mode.replace("-", " "),
											") with ",
											broker.name,
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/real-estate",
											className: "inline-flex h-10 items-center justify-center rounded-control bg-navy px-4 text-xs font-semibold text-surface",
											children: "Manage visits"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setBookedId(null),
											className: "h-10 rounded-control border border-line bg-surface px-4 text-xs font-semibold text-ink",
											children: "Book another"
										})]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-4 space-y-3.5",
								onSubmit: (e) => {
									e.preventDefault();
									const created = bookSiteVisit({
										propertyId: property.id,
										propertyTitle: property.title,
										brokerName: broker.name,
										visitorName: visitorName.trim() || "Guest Visitor",
										visitorPhone: visitorPhone.trim() || "90000 10001",
										date,
										slot,
										mode
									});
									setBookedId(created);
									toast.success("Site visit scheduled");
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1.5 rounded-control border border-line bg-paper p-1",
										children: [["in-person", "In-person visit"], ["video-walkthrough", "Video tour"]].map(([m, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setMode(m),
											className: cn("h-9 rounded-lg text-xs font-semibold transition-colors", mode === m ? "bg-surface text-navy shadow-card" : "text-muted"),
											children: label
										}, m))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Preferred date",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "date",
											value: date,
											onChange: (e) => setDate(e.target.value),
											className: fieldClass,
											required: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-1.5 text-sm font-semibold text-ink",
										children: "Time slot"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-2",
										children: TIME_SLOTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSlot(s),
											className: cn("h-10 rounded-control border font-mono text-xs font-semibold", slot === s ? "border-navy bg-navy text-surface" : "border-line bg-paper text-ink"),
											children: s
										}, s))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Your name",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: visitorName,
												onChange: (e) => setVisitorName(e.target.value),
												className: fieldClass,
												required: true
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Phone",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: visitorPhone,
												onChange: (e) => setVisitorPhone(e.target.value),
												className: fieldClass,
												required: true
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: cn(press, "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
										children: "Confirm site visit"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: broker.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-ink",
											children: broker.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												broker.agencyName,
												" · ",
												broker.closedDeals,
												" closed deals"
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs leading-relaxed text-muted",
									children: broker.bio
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `tel:${broker.phone.replace(/\s/g, "")}`,
										className: cn(press, "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-control border border-line text-xs font-semibold text-ink"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }), " Call broker"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/real-estate",
										className: cn(press, "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-control bg-paper text-xs font-semibold text-navy border border-line"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-3.5" }), " All broker units"]
									})]
								})
							]
						}),
						!property.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								addToCart("featured-boost", property.id);
								toast.success("Property spotlight boost added to cart");
								navigate({
									to: "/account",
									search: { section: "cart" }
								});
							},
							className: cn(press, "flex h-11 w-full items-center justify-center gap-2 rounded-control border border-brand bg-brand-soft text-xs font-semibold text-navy"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "size-4" }),
								" Feature this property on Map Discovery (",
								formatInr(featuredFee),
								")"
							]
						}) : null
					]
				})]
			})]
		})
	});
}
export { PropertyDetailPage as component };
