import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as LayoutGrid } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as formatPrice, _ as press, d as EmptyState, j as postedAgo, u as CategoryIcon, v as cn, y as useMarket } from "./router-C4hXMhoV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ads-BxnrVxNC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdsPage() {
	const listings = useMarket((state) => state.listings);
	const setStatus = useMarket((state) => state.setStatus);
	const removeListing = useMarket((state) => state.removeListing);
	const bump = useMarket((state) => state.bump);
	const [tab, setTab] = (0, import_react.useState)("active");
	const [confirmId, setConfirmId] = (0, import_react.useState)(null);
	const mine = listings.filter((listing) => listing.sellerId === "me" && listing.status === tab);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-20 border-b border-line bg-paper/95 px-4 pt-4 backdrop-blur-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-extrabold",
				children: "My ads"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid grid-cols-2 gap-1 pb-3",
				children: ["active", "sold"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab(key),
					className: cn("h-10 rounded-control text-sm font-extrabold", tab === key ? "bg-navy text-surface" : "text-muted"),
					children: key === "active" ? "Active" : "Sold"
				}, key))
			})]
		}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "size-7" }),
			title: tab === "active" ? "No live ads" : "Nothing sold yet",
			body: tab === "active" ? "Post something from your place. It shows up on the board right away." : "Ads you mark sold will wait here.",
			action: tab === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/sell",
				search: { edit: "" },
				className: "inline-flex h-12 items-center justify-center rounded-control bg-navy px-5 text-base font-extrabold text-surface",
				children: "Post an ad"
			}) : void 0
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-3 px-4 py-4",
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
					toast("Bumped to the top");
				}
			}, listing.id))
		})]
	});
}
function AdRow({ listing, confirming, onConfirm, onCancel, onDelete, onStatus, onBump }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-card border border-line bg-surface p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listing/$id",
			params: { id: listing.id },
			className: "flex gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "size-16 shrink-0 overflow-hidden rounded-control bg-brand-soft",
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
						className: "block font-extrabold tabular-nums",
						children: formatPrice(listing)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm font-bold",
						children: listing.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold text-muted",
						children: [
							listing.views,
							" views · ",
							postedAgo(listing.createdAt)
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
					className: cn(press, "inline-flex h-11 items-center justify-center rounded-control border border-line text-sm font-extrabold"),
					children: "Edit"
				}),
				listing.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onBump,
					className: cn(press, "h-11 rounded-control border border-line text-sm font-extrabold"),
					children: "Bump"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onStatus,
					className: cn(press, "h-11 rounded-control border border-line text-sm font-extrabold"),
					children: "Relist"
				}),
				listing.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onStatus,
					className: cn(press, "h-11 rounded-control border border-line text-sm font-extrabold"),
					children: "Mark sold"
				}) : null,
				confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDelete,
					className: cn(press, "h-11 rounded-control bg-navy text-sm font-extrabold text-surface"),
					children: "Confirm delete"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onConfirm,
					className: cn(press, "h-11 rounded-control border border-line text-sm font-extrabold text-muted"),
					children: "Delete"
				}),
				confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onCancel,
					className: "col-span-2 h-10 text-sm font-extrabold text-muted",
					children: "Cancel"
				}) : null
			]
		})]
	});
}
//#endregion
export { AdsPage as component };
