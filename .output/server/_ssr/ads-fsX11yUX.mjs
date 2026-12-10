import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { j as LayoutGrid, s as Sparkles } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { B as postedAgo, R as formatPrice, S as cn, d as useMarket, h as EmptyState, m as CategoryIcon, x as press } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ads-fsX11yUX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdsPage() {
	const listings = useMarket((state) => state.listings);
	const setStatus = useMarket((state) => state.setStatus);
	const removeListing = useMarket((state) => state.removeListing);
	const bump = useMarket((state) => state.bump);
	const addToCart = useMarket((state) => state.addToCart);
	const [tab, setTab] = (0, import_react.useState)("active");
	const [confirmId, setConfirmId] = (0, import_react.useState)(null);
	const mine = listings.filter((listing) => listing.sellerId === "me" && listing.status === tab);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-full pb-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl px-4 py-5 md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold text-ink",
					children: "My Ads"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-1 rounded-control bg-desk p-1 sm:w-64",
					children: ["active", "sold"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab(key),
						className: cn("h-9 rounded-lg text-xs font-semibold transition-colors", tab === key ? "bg-surface text-navy shadow-card" : "text-muted"),
						children: key === "active" ? "Active" : "Sold"
					}, key))
				})]
			}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "size-7" }),
				title: tab === "active" ? "No live ads" : "Nothing sold yet",
				body: tab === "active" ? "Post something from your place. It shows up on the marketplace right away." : "Ads you mark sold will wait here.",
				action: tab === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/sell",
					search: { edit: "" },
					className: "inline-flex h-11 items-center justify-center rounded-control bg-navy px-5 text-sm font-semibold text-surface",
					children: "Post an ad"
				}) : void 0
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 grid gap-4 md:grid-cols-2",
				children: mine.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdRow, {
					listing,
					confirming: confirmId === listing.id,
					onConfirm: () => setConfirmId(listing.id),
					onCancel: () => setConfirmId(null),
					onDelete: () => {
						removeListing(listing.id);
						setConfirmId(null);
						toast("Ad deleted");
					},
					onStatus: () => {
						const next = listing.status === "sold" ? "active" : "sold";
						setStatus(listing.id, next);
						toast(next === "sold" ? "Marked as sold" : "Ad is live again");
					},
					onBump: () => {
						bump(listing.id);
						toast.success("Bumped to the top");
					},
					onBoost: () => {
						addToCart("featured-boost", listing.id);
						toast.success("Featured boost added to cart");
					}
				}, listing.id))
			})]
		})
	});
}
function AdRow({ listing, confirming, onConfirm, onCancel, onDelete, onStatus, onBump, onBoost }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-card border border-line bg-surface p-4 card-elevated",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listing/$id",
			params: { id: listing.id },
			className: "flex gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "size-18 shrink-0 overflow-hidden rounded-control bg-brand-soft",
				children: listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: "",
					className: "h-full w-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center text-navy",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug: listing.category,
						className: "size-6"
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-mono text-base font-bold tabular-nums text-ink",
						children: formatPrice(listing)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm font-semibold text-ink",
						children: listing.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted",
						children: [
							listing.views,
							" views · ",
							postedAgo(listing.createdAt),
							listing.featured ? " · Featured" : ""
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid grid-cols-2 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/sell",
					search: { edit: listing.id },
					className: cn(press, "inline-flex h-10 items-center justify-center rounded-control border border-line text-xs font-semibold text-ink"),
					children: "Edit"
				}),
				listing.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onBump,
					className: cn(press, "h-10 rounded-control border border-line text-xs font-semibold text-ink"),
					children: "Bump"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onStatus,
					className: cn(press, "h-10 rounded-control border border-line text-xs font-semibold text-ink"),
					children: "Relist"
				}),
				listing.status === "active" && !listing.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBoost,
					className: cn(press, "inline-flex h-10 items-center justify-center gap-1 rounded-control border border-brand bg-brand-soft text-xs font-semibold text-navy"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), "Boost"]
				}) : null,
				listing.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onStatus,
					className: cn(press, "h-10 rounded-control border border-line text-xs font-semibold text-ink"),
					children: "Mark sold"
				}) : null,
				confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDelete,
					className: cn(press, "h-10 rounded-control bg-navy text-xs font-semibold text-surface"),
					children: "Confirm delete"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onConfirm,
					className: cn(press, "h-10 rounded-control border border-line text-xs font-semibold text-muted"),
					children: "Delete"
				}),
				confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onCancel,
					className: "col-span-2 h-9 text-xs font-semibold text-muted",
					children: "Cancel"
				}) : null
			]
		})]
	});
}
export { AdsPage as component };
