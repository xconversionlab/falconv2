import { i as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as Flag, f as Phone, m as MapPin, o as Shield, s as Share2, x as Eye, y as Heart } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as categoryLabel, M as queryListings, O as conditionLabel, P as sellerFor, _ as press, c as Avatar, j as postedAgo, k as formatInr, l as BackButton, p as PriceTag, r as Route$1, u as CategoryIcon, v as cn, y as useMarket } from "./router-C4hXMhoV.mjs";
import { n as ListingRow } from "./listing-card-BROdutev.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listing._id-gWfMcrkq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ListingPage() {
	const { id } = Route$1.useParams();
	const navigate = useNavigate();
	const listing = useMarket((state) => state.listings.find((item) => item.id === id));
	const listings = useMarket((state) => state.listings);
	const profile = useMarket((state) => state.profile);
	const saved = useMarket((state) => state.saved.includes(id));
	const reported = useMarket((state) => state.reported.includes(id));
	const toggleSaved = useMarket((state) => state.toggleSaved);
	const report = useMarket((state) => state.report);
	const bumpViews = useMarket((state) => state.bumpViews);
	const ensureThread = useMarket((state) => state.ensureThread);
	const setStatus = useMarket((state) => state.setStatus);
	const [callOpen, setCallOpen] = (0, import_react.useState)(false);
	const [offerOpen, setOfferOpen] = (0, import_react.useState)(false);
	const [offer, setOffer] = (0, import_react.useState)("");
	const [photo, setPhoto] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const key = `falcon-view-${id}`;
		if (sessionStorage.getItem(key)) return;
		sessionStorage.setItem(key, "1");
		bumpViews(id);
	}, [id, bumpViews]);
	if (!listing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 py-10 text-center text-sm font-bold text-muted",
			children: "This ad is no longer on Falcon."
		})]
	});
	const seller = sellerFor(listing.sellerId, profile);
	const mine = listing.sellerId === "me";
	const ads = listings.filter((item) => item.sellerId === listing.sellerId && item.status === "active").length;
	const similar = queryListings(listings, { category: listing.category }).filter((item) => item.id !== listing.id).slice(0, 4);
	const share = async () => {
		const text = `${listing.title} · ${formatInr(listing.price)}`;
		const url = window.location.href;
		if (navigator.share) try {
			await navigator.share({
				title: listing.title,
				text,
				url
			});
			return;
		} catch {
			return;
		}
		await navigator.clipboard.writeText(`${text}\n${url}`);
		toast("Link copied");
	};
	const openChat = (draft) => {
		const threadId = ensureThread(listing.id);
		if (!threadId) return;
		navigate({
			to: "/chats/$id",
			params: { id: threadId },
			search: { draft: draft ?? "" }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { light: true })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Share",
							onClick: () => void share(),
							className: cn(press, "grid size-11 place-items-center rounded-full bg-surface shadow-sheet"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": saved ? "Remove from saved" : "Save ad",
							"aria-pressed": saved,
							onClick: () => toggleSaved(listing.id),
							className: cn(press, "grid size-11 place-items-center rounded-full bg-surface shadow-sheet"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-5", saved && "fill-navy text-navy") })
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-full overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {
						listing,
						photo,
						setPhoto
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
									listing,
									className: "text-2xl text-navy"
								}),
								listing.negotiable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-muted",
									children: "Negotiable"
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-1 text-lg font-extrabold leading-snug",
									children: listing.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-muted",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
												listing.area,
												", ",
												listing.city
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: postedAgo(listing.createdAt) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 tabular-nums",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-3.5" }), listing.views]
										})
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-brand-soft px-3 py-1 text-xs font-extrabold text-navy",
										children: categoryLabel(listing.category)
									}),
									listing.kind === "rent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "For rent" }) : null,
									listing.kind === "job" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Job" }) : null,
									listing.kind === "sale" && listing.condition ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: conditionLabel(listing.condition) }) : null,
									listing.status === "sold" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Sold" }) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base leading-relaxed",
								children: listing.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card bg-brand-soft p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-sm font-extrabold text-navy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4" }), " Meet safely"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-2 space-y-1 text-sm font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Meet in a busy, public place." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Never share an OTP or a payment PIN." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pay only after you have seen the item." })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/seller/$id",
								params: { id: listing.sellerId },
								className: "flex items-center gap-3 rounded-card border border-line p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: seller.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold",
										children: mine ? "You" : seller.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold text-muted",
										children: [
											"On Falcon since ",
											seller.since,
											" · ",
											ads,
											" live ",
											ads === 1 ? "ad" : "ads"
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (reported) return;
									report(listing.id);
									toast("Report saved on this device");
								},
								className: "inline-flex items-center gap-2 text-sm font-extrabold text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "size-4" }), reported ? "Reported" : "Report this ad"]
							}),
							similar.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-2 text-base font-extrabold",
								children: "Similar ads"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: similar.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingRow, { listing: item }, item.id))
							})] }) : null
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "safe-bottom border-t border-line bg-surface px-3 pt-3",
				children: mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/sell",
						search: { edit: listing.id },
						className: cn(press, "inline-flex h-12 flex-1 items-center justify-center rounded-control border border-line font-extrabold"),
						children: "Edit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: cn(press, "h-12 flex-1 rounded-control bg-navy font-extrabold text-surface"),
						onClick: () => {
							setStatus(listing.id, listing.status === "sold" ? "active" : "sold");
							toast(listing.status === "sold" ? "Ad is live again" : "Marked as sold");
						},
						children: listing.status === "sold" ? "Relist" : "Mark sold"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [offerOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "flex gap-2",
						onSubmit: (event) => {
							event.preventDefault();
							const amount = Number(offer);
							if (!Number.isFinite(amount) || amount <= 0) {
								toast("Enter an amount");
								return;
							}
							openChat(`I can offer ${formatInr(amount)}. Is that okay?`);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "numeric",
							value: offer,
							onChange: (event) => setOffer(event.target.value.replace(/[^\d]/g, "")),
							placeholder: "Your offer",
							className: "h-12 min-w-0 flex-1 rounded-control border border-line px-3 font-bold outline-none focus:border-navy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: cn(press, "h-12 rounded-control bg-brand px-4 font-extrabold text-navy"),
							children: "Send"
						})]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOfferOpen((open) => !open),
								className: cn(press, "h-12 rounded-control border border-line px-3 text-sm font-extrabold"),
								children: "Offer"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCallOpen(true),
								className: cn(press, "grid size-12 place-items-center rounded-control border border-line"),
								"aria-label": "Call seller",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openChat(),
								className: cn(press, "h-12 flex-1 rounded-control bg-navy font-extrabold text-surface"),
								children: "Chat"
							})
						]
					})]
				})
			}),
			callOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex justify-center bg-ink/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full w-full max-w-phone flex-col justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-t-card bg-surface p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-muted",
								children: seller.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold tabular-nums",
								children: seller.phone || "No number yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-semibold text-muted",
								children: "Demo number for this preview. Nothing is connected to a real line."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: cn(press, "h-12 flex-1 rounded-control border border-line font-extrabold"),
									onClick: () => {
										if (!seller.phone) return;
										navigator.clipboard.writeText(seller.phone);
										toast("Number copied");
									},
									children: "Copy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: seller.phone ? `tel:${seller.phone.replace(/\s/g, "")}` : void 0,
									className: cn(press, "inline-flex h-12 flex-1 items-center justify-center rounded-control bg-navy font-extrabold text-surface"),
									children: "Call"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCallOpen(false),
								className: "mt-3 h-11 w-full text-sm font-extrabold text-muted",
								children: "Close"
							})
						]
					})
				})
			}) : null
		]
	});
}
function Tag({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "rounded-full border border-line px-3 py-1 text-xs font-extrabold",
		children
	});
}
function Gallery({ listing, photo, setPhoto }) {
	if (!listing.images.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-56 place-items-center bg-brand-soft text-navy",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
			slug: listing.category,
			className: "size-12"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex snap-x snap-mandatory overflow-x-auto",
			onScroll: (event) => {
				const width = event.currentTarget.clientWidth || 1;
				setPhoto(Math.round(event.currentTarget.scrollLeft / width));
			},
			children: listing.images.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: listing.title,
				className: "h-72 w-full shrink-0 snap-center object-cover"
			}, src))
		}), listing.images.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute bottom-3 left-0 flex w-full justify-center gap-1.5",
			children: listing.images.map((src, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 w-1.5 rounded-full", index === photo ? "bg-surface" : "bg-surface/50") }, src))
		}) : null]
	});
}
//#endregion
export { ListingPage as component };
