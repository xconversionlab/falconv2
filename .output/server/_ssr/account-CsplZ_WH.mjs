import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as LogOut, C as Plus, D as MessageCircle, E as Minus, G as ClipboardList, H as Crown, P as Languages, R as Heart, U as CreditCard, Y as CircleHelp, Z as ChevronRight, ct as BriefcaseBusiness, dt as Bell, et as Check, g as Settings, it as CalendarClock, nt as Camera, o as Trash2, ot as Building2, p as Shield, pt as ArrowLeft, u as ShoppingCart, y as RotateCcw, z as Handshake } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as FalconSignIn, r as useCurrentUserState, t as AgencyPanel } from "./agency-panel-BKXIm6cM.mjs";
import { B as postedAgo, E as CITIES, L as formatInr, S as cn, b as fieldClass, d as useMarket, f as Avatar, g as Field, j as PREMIUM_PLANS, l as Route$16, u as unreadTotal, x as press } from "./router-CoSCa8V5.mjs";
import { r as signOut } from "./client-CUr4kPB-.mjs";
// node_modules/.nitro/vite/services/ssr/assets/account-CsplZ_WH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function standalone() {
	const nav = navigator;
	return window.matchMedia("(display-mode: standalone)").matches || Boolean(nav.standalone);
}
function InstallCard() {
	const [promptEvent, setPromptEvent] = (0, import_react.useState)(null);
	const [installed, setInstalled] = (0, import_react.useState)(false);
	const [ios, setIos] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setInstalled(standalone());
		setIos(/iPad|iPhone|iPod/.test(navigator.userAgent));
		const onPrompt = (event) => {
			event.preventDefault();
			setPromptEvent(event);
		};
		const onInstalled = () => setInstalled(true);
		window.addEventListener("beforeinstallprompt", onPrompt);
		window.addEventListener("appinstalled", onInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", onPrompt);
			window.removeEventListener("appinstalled", onInstalled);
		};
	}, []);
	if (installed) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "card-elevated mx-4 rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-extrabold text-navy",
				children: "Install Falcon"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm font-semibold text-muted",
				children: "Put it on your home screen. It opens full screen, and the ads you save stay on this phone."
			}),
			promptEvent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: cn(press, "mt-3 h-12 w-full rounded-control bg-brand font-extrabold text-navy shadow-[0_2px_8px_rgb(0_184_208_/_0.3)]"),
				onClick: () => {
					promptEvent.prompt().then(async () => {
						if ((await promptEvent.userChoice).outcome === "accepted") {
							setInstalled(true);
							toast("Falcon is installing");
						}
						setPromptEvent(null);
					});
				},
				children: "Install"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm font-semibold",
				children: ios ? "In Safari, tap Share, then Add to Home Screen." : "In the browser menu, choose Install app or Add to Home Screen."
			})
		]
	});
}
var options = [
	{
		label: "Business packages",
		icon: BriefcaseBusiness,
		section: "packages"
	},
	{
		label: "Become an Elite Buyer",
		icon: Crown,
		section: "buyer"
	},
	{
		label: "Become an Elite Seller",
		icon: Crown,
		section: "seller"
	},
	{
		label: "View cart",
		icon: ShoppingCart,
		section: "cart"
	},
	{
		label: "Purchased packages & billing",
		icon: CreditCard,
		section: "billing"
	},
	{
		label: "Falcon Agency Partner",
		icon: Handshake,
		section: "agency"
	},
	{
		label: "Notifications",
		icon: Bell,
		section: "notifications"
	},
	{
		label: "Help & safety",
		icon: CircleHelp,
		section: "help"
	},
	{
		label: "Select language / भाषा चुनें",
		icon: Languages,
		section: "language"
	},
	{
		label: "Profile settings",
		icon: Settings,
		section: "settings"
	},
	{
		label: "Account & sign-in",
		icon: LogOut,
		section: "session"
	}
];
var row = "flex min-h-13 items-center gap-3 border-b border-line px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper last:border-b-0";
function AccountPage() {
	const { section } = Route$16.useSearch();
	const profile = useMarket((s) => s.profile);
	const city = useMarket((s) => s.city);
	const saved = useMarket((s) => s.saved.length);
	const savedProperties = useMarket((s) => s.savedProperties.length);
	const visits = useMarket((s) => s.siteVisits.filter((v) => v.status === "scheduled").length);
	const threads = useMarket((s) => s.threads);
	const cartCount = useMarket((s) => s.cart.reduce((sum, item) => sum + item.qty, 0));
	const subscriptions = useMarket((s) => s.subscriptions.filter((sub) => sub.status === "active"));
	const localAgency = useMarket((s) => s.localAgency);
	const reset = useMarket((s) => s.reset);
	const unread = unreadTotal(threads);
	const activeLabel = options.find((o) => o.section === section)?.label;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur-md md:hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: section ? "/account" : "/",
					search: {},
					"aria-label": "Back",
					className: "grid size-10 place-items-center rounded-full hover:bg-desk",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-lg font-extrabold tracking-tight text-navy",
					children: "Falcon"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-auto text-xs font-semibold text-muted",
					children: activeLabel ?? "Account"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line bg-surface p-5 card-elevated",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: profile.name || "Riya" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg font-bold text-ink md:text-xl",
									children: profile.name
								}),
								subscriptions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-navy",
									children: ["· ", subscriptions[0].name]
								}) : null,
								localAgency.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-brand",
									children: ["· ", localAgency.tier]
								}) : null
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-xs text-muted",
							children: [
								profile.area,
								", ",
								city,
								" · Active Falcon member"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/admin",
							className: cn(press, "inline-flex min-h-10 items-center gap-1.5 rounded-control border border-navy/30 bg-brand-soft px-3.5 text-xs font-semibold text-navy"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4" }), "Super Admin Console"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								reset();
								toast.success("Prototype sample data restored");
							},
							className: cn(press, "inline-flex min-h-10 items-center gap-1.5 rounded-control border border-line bg-surface px-3.5 text-xs font-semibold text-muted hover:text-ink"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), "Reset sample data"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/saved",
							className: "rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Saved items"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 font-mono text-base font-bold tabular-nums text-ink",
								children: saved + savedProperties
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/chats",
							className: "rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Unread chats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 font-mono text-base font-bold tabular-nums text-ink",
								children: unread
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/real-estate",
							className: "rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Site visits"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 font-mono text-base font-bold tabular-nums text-ink",
								children: visits
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/account",
							search: { section: "cart" },
							className: "rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Cart items"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 font-mono text-base font-bold tabular-nums text-ink",
								children: cartCount
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: cn("space-y-4 md:col-span-5 lg:col-span-4", section ? "hidden md:block" : "block"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "overflow-hidden rounded-card border border-line bg-surface",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "border-b border-line bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted",
									children: "Commerce & Real Estate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: row,
									to: "/sell",
									search: { edit: "" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4 text-navy" }),
										"Start selling",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-4 text-muted" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: row,
									to: "/ads",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4 text-navy" }),
										"My ads",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-4 text-muted" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: row,
									to: "/saved",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-4 text-navy" }),
										"Wishlist",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto font-mono text-xs text-muted tabular-nums",
											children: saved
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: row,
									to: "/real-estate",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4 text-navy" }),
										"Real Estate & Brokers",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-4 text-muted" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: row,
									to: "/chats",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4 text-navy" }),
										"Messages",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto font-mono text-xs text-navy tabular-nums",
											children: unread || ""
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "overflow-hidden rounded-card border border-line bg-surface",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "border-b border-line bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted",
									children: "Growth, Agency & Account"
								}),
								options.map((o) => {
									const active = section === o.section;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										className: cn(row, active && "bg-brand-soft text-navy", o.section === "agency" && !active && "bg-brand-soft/40"),
										to: "/account",
										search: { section: o.section },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(o.icon, { className: "size-4 text-navy" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-0 flex-1 truncate",
												children: o.label
											}),
											o.section === "cart" && cartCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-xs font-bold text-navy tabular-nums",
												children: cartCount
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 shrink-0 text-muted" })
										]
									}, o.section);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: row,
									to: "/admin",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4 text-navy" }),
										"Super Admin Dashboard",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-4 text-muted" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstallCard, {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: cn("md:col-span-7 lg:col-span-8", !section ? "hidden md:block" : "block"),
					children: !section ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Quick Workspace Shortcuts"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: "Select any menu item on the left to manage your Falcon profile, Premium subscriptions, checkout cart, or Agency Partner workbench."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 grid gap-3 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/account",
											search: { section: "agency" },
											className: "rounded-card border border-line bg-paper p-4 hover:border-navy",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "size-5 text-navy" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 font-bold text-ink",
													children: "Falcon Agency Workbench"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-xs text-muted",
													children: "Inspect leads, compute valuations & track commissions."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/premium",
											className: "rounded-card border border-line bg-paper p-4 hover:border-navy",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-5 text-navy" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 font-bold text-ink",
													children: "Premium & Boosts"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-xs text-muted",
													children: "Compare Elite Buyer, Elite Seller & Developer packs."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/real-estate",
											className: "rounded-card border border-line bg-paper p-4 hover:border-navy",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-5 text-navy" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 font-bold text-ink",
													children: "Scheduled Site Visits"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-0.5 text-xs text-muted",
													children: [visits, " upcoming property walkthroughs scheduled."]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/admin",
											className: "rounded-card border border-line bg-paper p-4 hover:border-navy",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-5 text-navy" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 font-bold text-ink",
													children: "Super Admin Console"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-xs text-muted",
													children: "Approve agencies, verify RERA properties & configure fees."
												})
											]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileSettings, {})]
					}) : section === "agency" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyPanel, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold text-ink",
								children: activeLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/account",
								search: {},
								className: "text-xs font-semibold text-navy md:hidden",
								children: "All menu options"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContent, { section })]
					})
				})]
			})]
		})]
	});
}
function SectionContent({ section }) {
	const threads = useMarket((s) => s.threads);
	const language = useMarket((s) => s.language);
	const setLanguage = useMarket((s) => s.setLanguage);
	const cart = useMarket((s) => s.cart);
	const orders = useMarket((s) => s.orders);
	const subscriptions = useMarket((s) => s.subscriptions);
	const addToCart = useMarket((s) => s.addToCart);
	const updateCartQty = useMarket((s) => s.updateCartQty);
	const removeFromCart = useMarket((s) => s.removeFromCart);
	const checkout = useMarket((s) => s.checkout);
	const cancelSubscription = useMarket((s) => s.cancelSubscription);
	const { user, isPending } = useCurrentUserState();
	const [working, setWorking] = (0, import_react.useState)(false);
	const [payMethod, setPayMethod] = (0, import_react.useState)("Simulated UPI");
	if (section === "settings") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileSettings, {});
	if (section === "help") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 rounded-card border border-line bg-surface p-5 text-sm leading-relaxed text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-navy",
				children: "Marketplace & Real Estate Safety"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Meet in a well-lit public spot and inspect electronics or vehicles thoroughly before paying." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Never share an OTP or pay an unverified advance before physically inspecting a product." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "For Real Estate, verify the RERA registration number shown on the property page with your assigned broker." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Falcon Agency partners can only source or quote deals on behalf of Falcon after approval." })
		]
	});
	if (section === "notifications") {
		const unreadThreads = threads.filter((t) => t.unread > 0);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-card border border-line bg-surface",
			children: unreadThreads.length ? unreadThreads.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/chats/$id",
				params: { id: t.id },
				search: { draft: "" },
				className: row,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4 text-navy" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t.unread, " unread message(s) in chat thread"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-4 text-muted" })
				]
			}, t.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted",
				children: "You are all caught up."
			})
		});
	}
	if (section === "language") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-ink",
				children: "Preferred interface language"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted",
				children: "Saved on this device. Secondary copy labels switch between English and हिन्दी."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: [{
					id: "en",
					label: "English",
					sub: "Default workspace language"
				}, {
					id: "hi",
					label: "हिन्दी (Hindi)",
					sub: "Prototype locale toggle"
				}].map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setLanguage(lang.id);
						toast.success(`Language set to ${lang.label}`);
					},
					className: cn("flex items-center justify-between rounded-control border p-4 text-left", language === lang.id ? "border-navy bg-brand-soft text-navy" : "border-line bg-paper text-ink"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold",
						children: lang.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: lang.sub
					})] }), language === lang.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : null]
				}, lang.id))
			})
		]
	});
	if (section === "session") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-card border border-line bg-surface p-5 text-sm text-muted",
			children: "Checking session…"
		}) : !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FalconSignIn, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-card border border-line bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-muted",
					children: "Signed in account"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-base font-bold text-ink",
					children: user.displayName ?? user.primaryEmail
				}),
				user.primaryEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: user.primaryEmail
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: working,
					className: cn(press, "mt-4 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-surface"),
					onClick: async () => {
						setWorking(true);
						try {
							await signOut();
							toast.success("Signed out");
						} catch {
							toast.error("Sign-out failed");
						} finally {
							setWorking(false);
						}
					},
					children: "Sign out"
				})
			]
		})
	});
	if (section === "cart") {
		const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
		const gst = Math.round(subtotal * .18);
		const total = subtotal + gst;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-card border border-line bg-surface p-5",
			children: cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "mx-auto size-8 text-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm font-bold text-ink",
						children: "Your cart is empty"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: "Add an Elite package, business plan, or Featured Boost to test checkout."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/premium",
						className: "mt-4 inline-flex min-h-10 items-center rounded-control bg-navy px-4 text-xs font-semibold text-surface",
						children: "Browse Premium Plans"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-line",
					children: cart.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-semibold text-ink",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-muted tabular-nums",
								children: formatInr(item.unitPrice)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Decrease quantity",
									onClick: () => updateCartQty(item.id, item.qty - 1),
									className: "grid size-8 place-items-center rounded-control border border-line",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-6 text-center font-mono text-xs font-semibold tabular-nums",
									children: item.qty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Increase quantity",
									onClick: () => updateCartQty(item.id, item.qty + 1),
									className: "grid size-8 place-items-center rounded-control border border-line",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Remove item",
									onClick: () => removeFromCart(item.id),
									className: "grid size-8 place-items-center text-muted hover:text-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})
							]
						})]
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-1.5 border-t border-line pt-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono tabular-nums",
								children: formatInr(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GST (18%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono tabular-nums",
								children: formatInr(gst)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between border-t border-line pt-2 font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total (Simulated)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono tabular-nums",
								children: formatInr(total)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-3 gap-2",
					children: [
						"Simulated UPI",
						"Simulated Card",
						"Agency Credit"
					].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPayMethod(m),
						className: cn("min-h-10 rounded-control border text-xs font-semibold", payMethod === m ? "border-navy bg-brand-soft text-navy" : "border-line bg-paper text-muted"),
						children: m.replace("Simulated ", "")
					}, m))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						const ord = checkout(payMethod);
						if (ord) toast.success(`Simulated order paid · ${ord.id}`);
					},
					className: cn(press, "mt-4 h-12 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
					children: ["Simulate Checkout · ", formatInr(total)]
				})
			] })
		});
	}
	if (section === "billing") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-card border border-line bg-surface p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-bold text-ink",
				children: "Active Subscriptions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 divide-y divide-line",
				children: subscriptions.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between py-2.5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold text-ink",
						children: sub.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							formatInr(sub.price),
							" ",
							sub.cadence,
							" ·",
							" ",
							sub.status === "active" ? `Renews ${sub.renewsOn}` : "Cancelled"
						]
					})] }), sub.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							cancelSubscription(sub.id);
							toast("Subscription cancelled");
						},
						className: "rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink",
						children: "Cancel"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold text-muted",
						children: "Cancelled"
					})]
				}, sub.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-card border border-line bg-surface p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-bold text-ink",
				children: "Simulated GST Invoices"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 divide-y divide-line",
				children: orders.map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs font-bold text-ink",
						children: ord.id
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							ord.items.map((i) => i.title).join(", "),
							" · ",
							ord.paymentMethod,
							" ·",
							" ",
							postedAgo(ord.createdAt)
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono font-bold tabular-nums text-ink",
						children: formatInr(ord.total)
					})]
				}, ord.id))
			})]
		})]
	});
	const filteredPlans = section === "buyer" ? PREMIUM_PLANS.filter((p) => p.id === "elite-buyer") : section === "seller" ? PREMIUM_PLANS.filter((p) => p.id === "elite-seller") : PREMIUM_PLANS.filter((p) => p.id === "business-pro" || p.id === "developer-pack");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: filteredPlans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-card border border-line bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-ink",
						children: plan.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted",
						children: plan.audience
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xl font-bold tabular-nums text-navy",
						children: [formatInr(plan.price), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-right font-sans text-[11px] font-normal text-muted",
							children: plan.cadence
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1.5 text-xs text-ink",
					children: plan.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-brand" }), f]
					}, f))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							addToCart(plan.id);
							toast.success(`${plan.name} added to cart`);
						},
						className: cn(press, "min-h-10 rounded-control bg-navy px-4 text-xs font-semibold text-surface"),
						children: "Add to cart"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/premium",
						className: "inline-flex min-h-10 items-center rounded-control border border-line px-4 text-xs font-semibold text-ink",
						children: "Compare all plans"
					})]
				})
			]
		}, plan.id))
	});
}
function ProfileSettings() {
	const profile = useMarket((s) => s.profile);
	const setProfile = useMarket((s) => s.setProfile);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-4 rounded-card border border-line bg-surface p-5",
		onSubmit: (e) => {
			e.preventDefault();
			toast.success("Profile saved on this device");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-bold text-ink",
				children: "Marketplace & Contact Details"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Full Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: profile.name,
							onChange: (e) => setProfile({ name: e.target.value }),
							maxLength: 40
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Phone",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: profile.phone,
							onChange: (e) => setProfile({ phone: e.target.value }),
							inputMode: "tel",
							maxLength: 16
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "City",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: fieldClass,
							value: profile.city,
							onChange: (e) => setProfile({ city: e.target.value }),
							children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Neighbourhood / Area",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: profile.area,
							onChange: (e) => setProfile({ area: e.target.value }),
							maxLength: 40
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Saved locally for prototype listings and site visits."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: cn(press, "min-h-11 rounded-control bg-navy px-5 text-sm font-semibold text-surface"),
					children: "Save details"
				})]
			})
		]
	});
}
export { AccountPage as component };
