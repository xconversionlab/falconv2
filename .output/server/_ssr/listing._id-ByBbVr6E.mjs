import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as Flag, R as Heart, V as Eye, b as Rocket, h as Share2, k as MapPin, m as ShieldCheck, p as Shield, w as Phone } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as ListingRow } from "./listing-card-2y3RWjsB.mjs";
import { B as postedAgo, F as conditionLabel, L as formatInr, N as categoryLabel, S as cn, V as queryListings, W as sellerFor, _ as PriceTag, d as useMarket, f as Avatar, i as Route$3, m as CategoryIcon, p as BackButton, x as press } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/listing._id-ByBbVr6E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ListingPage() {
	const { id } = Route$3.useParams();
	const navigate = useNavigate();
	const listing = useMarket((state) => state.listings.find((item) => item.id === id));
	const listings = useMarket((state) => state.listings);
	const profile = useMarket((state) => state.profile);
	const saved = useMarket((state) => state.saved.includes(id));
	const reported = useMarket((state) => state.reported.includes(id));
	const featuredFee = useMarket((state) => state.platformSettings.featuredFeeInr);
	const toggleSaved = useMarket((state) => state.toggleSaved);
	const report = useMarket((state) => state.report);
	const bumpViews = useMarket((state) => state.bumpViews);
	const ensureThread = useMarket((state) => state.ensureThread);
	const setStatus = useMarket((state) => state.setStatus);
	const addToCart = useMarket((state) => state.addToCart);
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
		className: "mx-auto max-w-4xl p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-sm font-semibold text-muted",
			children: "This listing is no longer available on Falcon."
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
	const purchaseModule = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 rounded-card border border-line bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: categoryLabel(listing.category) }),
						listing.kind === "rent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "For rent" })] }) : null,
						listing.kind === "job" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Job" })] }) : null,
						listing.kind === "sale" && listing.condition ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: conditionLabel(listing.condition) })] }) : null,
						listing.verifiedByAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5" }), " Agency Inspected"]
						})] }) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTag, {
					listing,
					className: "mt-2 block text-3xl text-ink"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-xs font-medium text-muted",
					children: [
						listing.negotiable ? "Negotiable price" : "Fixed price",
						" ·",
						" ",
						listing.status === "sold" ? "Marked sold" : "Available"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-xl font-bold tracking-tight text-ink",
					children: listing.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 flex flex-wrap items-center gap-x-3 text-xs font-medium text-muted",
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
							className: "inline-flex items-center gap-1 font-mono tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-3.5" }),
								listing.views,
								" views"
							]
						})
					]
				})
			] }),
			mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5 border-t border-line pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/sell",
						search: { edit: listing.id },
						className: cn(press, "inline-flex h-11 items-center justify-center rounded-control border border-line text-sm font-semibold"),
						children: "Edit ad"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: cn(press, "h-11 rounded-control bg-navy text-sm font-semibold text-surface"),
						onClick: () => {
							setStatus(listing.id, listing.status === "sold" ? "active" : "sold");
							toast(listing.status === "sold" ? "Ad is live again" : "Marked as sold");
						},
						children: listing.status === "sold" ? "Relist" : "Mark sold"
					})]
				}), !listing.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						addToCart("featured-boost", listing.id);
						toast.success("Featured boost added to cart");
						navigate({
							to: "/account",
							search: { section: "cart" }
						});
					},
					className: cn(press, "flex h-11 w-full items-center justify-center gap-2 rounded-control border border-brand bg-brand-soft text-sm font-semibold text-navy"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "size-4" }),
						"Boost to Featured (",
						formatInr(featuredFee),
						")"
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs font-semibold text-brand",
					children: "Currently featured in top search"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5 border-t border-line pt-4",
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
						placeholder: "Your offer (₹)",
						className: "h-11 min-w-0 flex-1 rounded-control border border-line px-3 text-sm font-semibold outline-none focus:border-navy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: cn(press, "h-11 rounded-control bg-brand px-4 text-sm font-semibold text-surface"),
						children: "Send"
					})]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOfferOpen((open) => !open),
							className: cn(press, "h-11 rounded-control border border-line px-3.5 text-sm font-semibold"),
							children: "Offer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCallOpen(true),
							className: cn(press, "grid size-11 place-items-center rounded-control border border-line"),
							"aria-label": "Call seller",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => openChat(),
							className: cn(press, "h-11 flex-1 rounded-control bg-navy text-sm font-semibold text-surface"),
							children: "Chat with seller"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/seller/$id",
				params: { id: listing.sellerId },
				className: "flex items-center gap-3 border-t border-line pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: seller.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-ink",
						children: mine ? "You" : seller.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							"Member since ",
							seller.since,
							" · ",
							ads,
							" active ",
							ads === 1 ? "ad" : "ads"
						]
					})]
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 pt-3 pb-24 md:px-6 md:py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Share",
							onClick: () => void share(),
							className: cn(press, "grid size-11 place-items-center rounded-full border border-line bg-surface"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": saved ? "Remove from saved" : "Save ad",
							"aria-pressed": saved,
							onClick: () => toggleSaved(listing.id),
							className: cn(press, "grid size-11 place-items-center rounded-full border border-line bg-surface"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4.5", saved && "fill-navy text-navy") })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6 lg:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {
								listing,
								photo,
								setPhoto
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-bold text-ink",
									children: "Item description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-ink/90",
									children: listing.description
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-brand-soft/60 p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-sm font-bold text-navy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4" }), " Falcon Safe-Trade Guidelines"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-2 space-y-1 text-xs leading-relaxed text-ink/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Meet in a public location and verify item condition before paying." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Never share OTPs, bank PINs, or advance transfers to unknown accounts." })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (reported) return;
									report(listing.id);
									toast("Report recorded for review");
								},
								className: "inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "size-3.5" }), reported ? "Reported for moderation" : "Report this listing"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:sticky lg:top-20",
							children: purchaseModule
						})
					})]
				}),
				similar.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 text-base font-bold text-ink",
						children: "Similar listings"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: similar.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingRow, { listing: item }, item.id))
					})]
				}) : null
			]
		}), callOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs md:items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-t-card bg-surface p-5 shadow-sheet md:rounded-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-muted",
						children: seller.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-mono text-2xl font-semibold tabular-nums",
						children: seller.phone || "No number listed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: "Simulated prototype contact line. Use in-app chat for instant replies."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn(press, "h-11 flex-1 rounded-control border border-line text-sm font-semibold"),
							onClick: () => {
								if (!seller.phone) return;
								navigator.clipboard.writeText(seller.phone);
								toast("Number copied");
							},
							children: "Copy number"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: seller.phone ? `tel:${seller.phone.replace(/\s/g, "")}` : void 0,
							className: cn(press, "inline-flex h-11 flex-1 items-center justify-center rounded-control bg-navy text-sm font-semibold text-surface"),
							children: "Call"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCallOpen(false),
						className: "mt-3 h-10 w-full text-xs font-semibold text-muted",
						children: "Close"
					})
				]
			})
		}) : null]
	});
}
function Gallery({ listing, photo, setPhoto }) {
	if (!listing.images.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-64 place-items-center rounded-card border border-line bg-brand-soft text-navy",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
			slug: listing.category,
			className: "size-12"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden rounded-card border border-line bg-surface",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex snap-x snap-mandatory overflow-x-auto",
			onScroll: (event) => {
				const width = event.currentTarget.clientWidth || 1;
				setPhoto(Math.round(event.currentTarget.scrollLeft / width));
			},
			children: listing.images.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: listing.title,
				referrerPolicy: "no-referrer",
				className: "h-72 w-full shrink-0 snap-center object-cover sm:h-96"
			}, src))
		}), listing.images.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute bottom-3 left-0 flex w-full justify-center gap-1.5",
			children: listing.images.map((src, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 w-1.5 rounded-full", index === photo ? "bg-surface" : "bg-surface/50") }, src))
		}) : null]
	});
}
export { ListingPage as component };
