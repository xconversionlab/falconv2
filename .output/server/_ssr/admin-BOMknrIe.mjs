import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as Flag, M as LayoutDashboard, T as Package, U as CreditCard, X as CircleCheck, g as Settings, m as ShieldCheck, n as Wallet, ot as Building2, q as CircleX, r as Users, s as Sparkles, y as RotateCcw, z as Handshake } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { B as postedAgo, L as formatInr, O as DEFAULT_PLATFORM_SETTINGS, S as cn, b as fieldClass, d as useMarket, v as ScreenHeader, x as press, z as formatPropertyPrice } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-BOMknrIe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ADMIN_TABS = [
	{
		id: "overview",
		label: "Overview",
		icon: LayoutDashboard
	},
	{
		id: "approvals",
		label: "Approvals",
		icon: ShieldCheck
	},
	{
		id: "users",
		label: "Users",
		icon: Users
	},
	{
		id: "agencies",
		label: "Agencies",
		icon: Handshake
	},
	{
		id: "properties",
		label: "Properties",
		icon: Building2
	},
	{
		id: "listings",
		label: "Listings",
		icon: Package
	},
	{
		id: "transactions",
		label: "Transactions",
		icon: Wallet
	},
	{
		id: "subscriptions",
		label: "Subscriptions",
		icon: CreditCard
	},
	{
		id: "settings",
		label: "Platform Settings",
		icon: Settings
	}
];
function AdminPage() {
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [search, setSearch] = (0, import_react.useState)("");
	const listings = useMarket((s) => s.listings);
	const properties = useMarket((s) => s.properties);
	const siteVisits = useMarket((s) => s.siteVisits);
	const localAgency = useMarket((s) => s.localAgency);
	const agencyDeals = useMarket((s) => s.agencyDeals);
	const payoutRequests = useMarket((s) => s.payoutRequests);
	const orders = useMarket((s) => s.orders);
	const subscriptions = useMarket((s) => s.subscriptions);
	const adminUsers = useMarket((s) => s.adminUsers);
	const platformSettings = useMarket((s) => s.platformSettings);
	const setLocalAgencyStatus = useMarket((s) => s.setLocalAgencyStatus);
	const setLocalAgencyRate = useMarket((s) => s.setLocalAgencyRate);
	const reviewLocalDeal = useMarket((s) => s.reviewLocalDeal);
	const reviewPayout = useMarket((s) => s.reviewPayout);
	const togglePropertyVerified = useMarket((s) => s.togglePropertyVerified);
	const togglePropertyFeatured = useMarket((s) => s.togglePropertyFeatured);
	const setPropertyStatus = useMarket((s) => s.setPropertyStatus);
	const toggleListingVerified = useMarket((s) => s.toggleListingVerified);
	const toggleListingFeatured = useMarket((s) => s.toggleListingFeatured);
	const toggleListingFlag = useMarket((s) => s.toggleListingFlag);
	const removeListing = useMarket((s) => s.removeListing);
	const updateUserStatus = useMarket((s) => s.updateUserStatus);
	const updateUserTier = useMarket((s) => s.updateUserTier);
	const toggleUserVerified = useMarket((s) => s.toggleUserVerified);
	const cancelSubscription = useMarket((s) => s.cancelSubscription);
	const updatePlatformSettings = useMarket((s) => s.updatePlatformSettings);
	const [bannerDraft, setBannerDraft] = (0, import_react.useState)(platformSettings.maintenanceBanner);
	const [commissionDraft, setCommissionDraft] = (0, import_react.useState)(String(platformSettings.commissionPercent));
	const [featuredFeeDraft, setFeaturedFeeDraft] = (0, import_react.useState)(String(platformSettings.featuredFeeInr));
	const [visitDepositDraft, setVisitDepositDraft] = (0, import_react.useState)(String(platformSettings.siteVisitDepositInr));
	const pendingApprovalsCount = (localAgency.status === "pending" ? 1 : 0) + agencyDeals.filter((d) => d.status === "submitted").length + properties.filter((p) => !p.verified).length + listings.filter((l) => l.flagged).length + payoutRequests.filter((p) => p.status === "pending").length;
	const grossOrderVolume = orders.reduce((s, o) => s + o.total, 0);
	const commissionPool = agencyDeals.filter((d) => d.status === "completed").reduce((s, d) => s + d.commissionAmount, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Super Admin" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-brand",
							children: "Falcon Operations Console"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-2xl font-bold tracking-tight text-ink",
							children: "Super Admin Dashboard"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Central governance across Marketplace listings, Real Estate RERA verification, Falcon Agency commissions, and Premium billing."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-control border border-line bg-surface px-3.5 py-2 text-xs font-medium text-muted",
						children: "Interactive Prototype Console · Changes update live across all tabs"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar mt-5 flex gap-2 overflow-x-auto border-b border-line pb-3",
					children: ADMIN_TABS.map((item) => {
						const Icon = item.icon;
						const active = tab === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab(item.id),
							className: cn("inline-flex min-h-10 shrink-0 items-center gap-2 rounded-control px-3.5 text-xs font-semibold transition-colors", active ? "bg-navy text-surface" : "border border-line bg-surface text-muted hover:text-ink"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }),
								item.label,
								item.id === "approvals" && pendingApprovalsCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[11px] opacity-90",
									children: [
										"(",
										pendingApprovalsCount,
										")"
									]
								}) : null
							]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6",
					children: [
						tab === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Active Marketplace Ads",
										value: String(listings.filter((l) => l.status === "active").length),
										sub: `${listings.filter((l) => l.verifiedByAgency).length} agency verified`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Real Estate Inventory",
										value: String(properties.length),
										sub: `${siteVisits.length} scheduled site visits`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Simulated Order Volume",
										value: formatInr(grossOrderVolume),
										sub: `${subscriptions.filter((s) => s.status === "active").length} active subscriptions`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Pending Queue Items",
										value: String(pendingApprovalsCount),
										sub: `Settled agency commission ${formatInr(commissionPool)}`
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-6 lg:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-card border border-line bg-surface p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-bold text-ink",
											children: "Needs Immediate Review"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setTab("approvals"),
											className: "text-xs font-semibold text-navy hover:underline",
											children: "Open full queue"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 divide-y divide-line text-sm",
										children: [
											localAgency.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between py-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-semibold text-ink",
													children: ["Partner Application · ", localAgency.name]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted",
													children: localAgency.city
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setLocalAgencyStatus("approved");
														toast.success("Partner approved");
													},
													className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
													children: "Approve"
												})]
											}) : null,
											properties.filter((p) => !p.verified).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between py-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-semibold text-ink",
													children: ["Verify RERA · ", p.title]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted",
													children: [
														p.reraId,
														" · ",
														p.city
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														togglePropertyVerified(p.id);
														toast.success("Property RERA verified");
													},
													className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
													children: "Verify"
												})]
											}, p.id)),
											agencyDeals.filter((d) => d.status === "submitted").map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between py-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-ink",
													children: d.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted",
													children: [
														d.partnerName,
														" · ",
														formatInr(d.amount)
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														reviewLocalDeal(d.id, "accepted");
														toast.success("Deal accepted");
													},
													className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
													children: "Accept"
												})]
											}, d.id)),
											pendingApprovalsCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "py-4 text-xs text-muted",
												children: "All partner applications, deals, and RERA listings are clear."
											}) : null
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-card border border-line bg-surface p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-ink",
										children: "Latest Simulated Transactions"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 divide-y divide-line text-sm",
										children: orders.slice(0, 5).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between py-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono text-xs font-bold text-ink",
												children: o.id
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted",
												children: [
													o.items.map((i) => i.title).join(", "),
													" · ",
													o.paymentMethod
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-semibold tabular-nums text-ink",
												children: formatInr(o.total)
											})]
										}, o.id))
									})]
								})]
							})]
						}) : null,
						tab === "approvals" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Agency Partner & Deal Approvals"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 divide-y divide-line text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-ink",
											children: [
												localAgency.name || "Unnamed Partner",
												" · ",
												localAgency.city
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												"Status: ",
												localAgency.status,
												" · Commission ",
												localAgency.commissionRate,
												"%"
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setLocalAgencyStatus("approved");
													toast.success("Agency approved");
												},
												className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
												children: "Approve"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setLocalAgencyStatus("suspended");
													toast("Agency suspended");
												},
												className: "rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted",
												children: "Suspend"
											})]
										})]
									}), agencyDeals.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-ink",
											children: [
												"[",
												d.direction.toUpperCase(),
												"] ",
												d.title
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												d.partnerName,
												" · ",
												formatInr(d.amount),
												" · Commission",
												" ",
												formatInr(d.commissionAmount),
												" · Status: ",
												d.status
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [
												d.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														reviewLocalDeal(d.id, "accepted");
														toast.success("Deal accepted");
													},
													className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
													children: "Accept"
												}) : null,
												d.status === "accepted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														reviewLocalDeal(d.id, "completed");
														toast.success("Deal completed & commission unlocked");
													},
													className: "rounded-control bg-brand px-3 py-1.5 text-xs font-semibold text-surface",
													children: "Mark Completed"
												}) : null,
												d.status !== "declined" && d.status !== "completed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														reviewLocalDeal(d.id, "declined");
														toast("Deal declined");
													},
													className: "rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted",
													children: "Decline"
												}) : null
											]
										})]
									}, d.id))]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Property Verification & Payout Queue"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 divide-y divide-line text-sm",
									children: [properties.filter((p) => !p.verified).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-ink",
											children: p.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												"RERA ",
												p.reraId,
												" · ",
												p.locality,
												", ",
												p.city
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												togglePropertyVerified(p.id);
												toast.success("Property verified");
											},
											className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
											children: "Verify RERA"
										})]
									}, p.id)), payoutRequests.map((pay) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-ink",
											children: [
												"Payout · ",
												pay.partnerName,
												" · ",
												formatInr(pay.amount)
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												pay.upiOrBank,
												" · Status: ",
												pay.status
											]
										})] }), pay.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													reviewPayout(pay.id, "simulated-paid");
													toast.success("Simulated payout marked paid");
												},
												className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
												children: "Approve Payout"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													reviewPayout(pay.id, "rejected");
													toast("Payout rejected");
												},
												className: "rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted",
												children: "Reject"
											})]
										}) : null]
									}, pay.id))]
								})]
							})]
						}) : null,
						tab === "users" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-ink",
								children: "Platform Users & Roles"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-line text-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "User"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "City"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "Role"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "Tier"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 text-right font-semibold",
												children: "Actions"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-line",
										children: adminUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 pr-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-ink",
													children: u.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-muted",
													children: u.email
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pr-3 text-ink",
												children: u.city
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pr-3 capitalize text-muted",
												children: u.role
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pr-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													"aria-label": `Tier for ${u.name}`,
													value: u.tier,
													onChange: (e) => {
														updateUserTier(u.id, e.target.value);
														toast.success("Tier updated");
													},
													className: "rounded-control border border-line bg-paper px-2 py-1 text-xs font-semibold text-ink",
													children: [
														"Standard",
														"Elite Buyer",
														"Elite Seller",
														"Business Pro"
													].map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: tier }, tier))
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 pr-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("font-semibold", u.status === "active" ? "text-navy" : "text-muted"),
													children: u.status
												}), u.verified ? " · Verified" : ""]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => toggleUserVerified(u.id),
														className: "rounded-control border border-line px-2.5 py-1 font-semibold text-ink hover:bg-paper",
														children: u.verified ? "Unverify" : "Verify"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => updateUserStatus(u.id, u.status === "active" ? "suspended" : "active"),
														className: "rounded-control border border-line px-2.5 py-1 font-semibold text-muted hover:text-ink",
														children: u.status === "active" ? "Suspend" : "Restore"
													})]
												})
											})
										] }, u.id))
									})]
								})
							})]
						}) : null,
						tab === "agencies" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Primary Partner Configuration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 grid gap-4 md:grid-cols-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted",
												children: "Partner"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-0.5 text-sm font-bold text-ink",
												children: [
													localAgency.name,
													" · ",
													localAgency.city
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted",
												children: localAgency.tier
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted",
											children: "Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 flex flex-wrap gap-1.5",
											children: [
												"pending",
												"approved",
												"suspended",
												"rejected"
											].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setLocalAgencyStatus(st);
													toast.success(`Partner status set to ${st}`);
												},
												className: cn("rounded-control border px-2.5 py-1 text-xs font-semibold capitalize", localAgency.status === st ? "border-navy bg-navy text-surface" : "border-line bg-paper text-muted"),
												children: st
											}, st))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs text-muted",
											children: ["Partner Commission Rate (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1,
												max: 20,
												value: localAgency.commissionRate,
												onChange: (e) => setLocalAgencyRate(Number(e.target.value) || 6),
												className: cn(fieldClass, "mt-1")
											})]
										}) })
									]
								})]
							})
						}) : null,
						tab === "properties" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Real Estate Moderation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/real-estate",
									className: "text-xs font-semibold text-navy hover:underline",
									children: "View public map"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-line text-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "Property"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "Price"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "RERA"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3 font-semibold",
												children: "Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 text-right font-semibold",
												children: "Controls"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-line",
										children: properties.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 pr-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/property/$id",
													params: { id: p.id },
													className: "font-semibold text-ink hover:underline",
													children: p.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-muted",
													children: [
														p.locality,
														", ",
														p.city,
														" · ",
														p.type,
														" · ",
														p.intent
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pr-3 font-mono font-semibold tabular-nums",
												children: formatPropertyPrice(p)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pr-3 font-mono text-[11px] text-muted",
												children: p.reraId
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pr-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													"aria-label": `Status for ${p.title}`,
													value: p.status,
													onChange: (e) => setPropertyStatus(p.id, e.target.value),
													className: "rounded-control border border-line bg-paper px-2 py-1 text-xs font-semibold",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "available",
															children: "available"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "reserved",
															children: "reserved"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "closed",
															children: "closed"
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => togglePropertyVerified(p.id),
														className: cn("rounded-control border px-2.5 py-1 font-semibold", p.verified ? "border-navy bg-brand-soft text-navy" : "border-line text-muted"),
														children: p.verified ? "Verified" : "Verify"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => togglePropertyFeatured(p.id),
														className: cn("rounded-control border px-2.5 py-1 font-semibold", p.featured ? "border-brand bg-brand text-surface" : "border-line text-muted"),
														children: p.featured ? "Featured" : "Feature"
													})]
												})
											})
										] }, p.id))
									})]
								})
							})]
						}) : null,
						tab === "listings" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between gap-3 sm:flex-row sm:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-base font-bold text-ink",
									children: [
										"Marketplace Listings (",
										listings.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: search,
									onChange: (e) => setSearch(e.target.value),
									placeholder: "Filter by title or city…",
									className: cn(fieldClass, "sm:max-w-xs")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 divide-y divide-line text-sm",
								children: listings.filter((l) => {
									const q = search.trim().toLowerCase();
									if (!q) return true;
									return `${l.title} ${l.city} ${l.category}`.toLowerCase().includes(q);
								}).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/listing/$id",
											params: { id: l.id },
											className: "font-semibold text-ink hover:underline",
											children: l.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												formatInr(l.price),
												" · ",
												l.city,
												" · ",
												l.category,
												" · ",
												postedAgo(l.createdAt),
												l.flagged ? " · Flagged" : ""
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleListingVerified(l.id),
												className: cn("inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold", l.verifiedByAgency ? "border-navy bg-brand-soft text-navy" : "border-line text-muted"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), l.verifiedByAgency ? "Inspected" : "Mark Inspected"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleListingFeatured(l.id),
												className: cn("inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold", l.featured ? "border-brand bg-brand text-surface" : "border-line text-muted"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), l.featured ? "Featured" : "Feature"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleListingFlag(l.id),
												className: cn("inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold", l.flagged ? "border-navy bg-ink text-surface" : "border-line text-muted"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "size-3.5" }), l.flagged ? "Clear Flag" : "Flag"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													removeListing(l.id);
													toast("Listing removed");
												},
												className: "inline-flex items-center gap-1 rounded-control border border-line px-2.5 py-1.5 font-semibold text-muted hover:text-ink",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3.5" }), "Remove"]
											})
										]
									})]
								}, l.id))
							})]
						}) : null,
						tab === "transactions" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-base font-bold text-ink",
									children: [
										"Simulated Orders & Invoices (",
										orders.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 divide-y divide-line text-sm",
									children: orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between py-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs font-bold text-ink",
											children: o.id
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												o.items.map((i) => i.title).join(", "),
												" · ",
												o.paymentMethod
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono font-bold tabular-nums text-ink",
											children: formatInr(o.total)
										})]
									}, o.id))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Agency Commission & Payout Ledger"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 divide-y divide-line text-sm",
									children: payoutRequests.map((pay) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 py-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-ink",
											children: [
												pay.partnerName,
												" · ",
												formatInr(pay.amount)
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												pay.upiOrBank,
												" · ",
												pay.status
											]
										})] }), pay.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												reviewPayout(pay.id, "simulated-paid");
												toast.success("Simulated payout settled");
											},
											className: "rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface",
											children: "Settle"
										}) : null]
									}, pay.id))
								})]
							})]
						}) : null,
						tab === "subscriptions" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-ink",
								children: "Active & Historical Subscriptions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 divide-y divide-line text-sm",
								children: subscriptions.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold text-ink",
										children: [
											sub.name,
											" · ",
											sub.subscriberName
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: [
											formatInr(sub.price),
											" ",
											sub.cadence,
											" · Status: ",
											sub.status,
											" · Renews",
											" ",
											sub.renewsOn
										]
									})] }), sub.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											cancelSubscription(sub.id);
											toast("Subscription cancelled");
										},
										className: "rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink",
										children: "Cancel plan"
									}) : null]
								}, sub.id))
							})]
						}) : null,
						tab === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "max-w-2xl space-y-4 rounded-card border border-line bg-surface p-5",
							onSubmit: (e) => {
								e.preventDefault();
								updatePlatformSettings({
									commissionPercent: Math.max(1, Math.min(25, Number(commissionDraft) || 6)),
									featuredFeeInr: Math.max(49, Number(featuredFeeDraft) || 299),
									siteVisitDepositInr: Math.max(0, Number(visitDepositDraft) || 0),
									maintenanceBanner: bannerDraft.trim()
								});
								toast.success("Platform settings saved");
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Global Platform Settings"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold text-ink",
											children: ["Default Agency Commission (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: commissionDraft,
												onChange: (e) => setCommissionDraft(e.target.value),
												className: cn(fieldClass, "mt-1.5")
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold text-ink",
											children: ["Featured Boost Fee (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: featuredFeeDraft,
												onChange: (e) => setFeaturedFeeDraft(e.target.value),
												className: cn(fieldClass, "mt-1.5")
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold text-ink",
											children: ["Site Visit Deposit (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: visitDepositDraft,
												onChange: (e) => setVisitDepositDraft(e.target.value),
												className: cn(fieldClass, "mt-1.5")
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold text-ink",
									children: ["Global Announcement Banner (optional — appears at top of app)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: bannerDraft,
										onChange: (e) => setBannerDraft(e.target.value),
										placeholder: "Leave empty to hide top banner",
										className: cn(fieldClass, "mt-1.5")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: cn(press, "min-h-11 rounded-control bg-navy px-5 text-sm font-semibold text-surface"),
										children: "Save settings"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											updatePlatformSettings(DEFAULT_PLATFORM_SETTINGS);
											setCommissionDraft(String(DEFAULT_PLATFORM_SETTINGS.commissionPercent));
											setFeaturedFeeDraft(String(DEFAULT_PLATFORM_SETTINGS.featuredFeeInr));
											setVisitDepositDraft(String(DEFAULT_PLATFORM_SETTINGS.siteVisitDepositInr));
											setBannerDraft(DEFAULT_PLATFORM_SETTINGS.maintenanceBanner);
											toast("Restored default settings");
										},
										className: "inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line px-4 text-xs font-semibold text-muted hover:text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), "Restore defaults"]
									})]
								})
							]
						}) : null
					]
				})
			]
		})]
	});
}
function MetricCard({ label, value, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-surface p-4 card-elevated",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-2xl font-bold tabular-nums text-ink",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted",
				children: sub
			})
		]
	});
}
export { AdminPage as component };
