import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as MessageCircle } from "../_libs/lucide-react.mjs";
import { B as postedAgo, W as sellerFor, d as useMarket, f as Avatar, h as EmptyState, y as TextLink } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/chats.index-CYPWH8MI.js
var import_jsx_runtime = require_jsx_runtime();
function ChatsPage() {
	const threads = useMarket((state) => state.threads);
	const listings = useMarket((state) => state.listings);
	const profile = useMarket((state) => state.profile);
	const ordered = [...threads].sort((a, b) => {
		const at = a.messages.at(-1)?.at ?? 0;
		return (b.messages.at(-1)?.at ?? 0) - at;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-full pb-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl md:px-6 md:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper/95 px-4 py-4 backdrop-blur-md md:static md:rounded-t-card md:border md:bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold text-ink",
					children: "Messages"
				})
			}), ordered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-7" }),
				title: "No chats yet",
				body: "Open an ad and message the seller. Your threads appear here.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
					to: "/",
					children: "Browse ads"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line md:rounded-b-card md:border-x md:border-b md:border-line md:bg-surface",
				children: ordered.map((thread) => {
					const listing = listings.find((item) => item.id === thread.listingId);
					const seller = sellerFor(thread.sellerId, profile);
					const name = thread.peerName ?? seller.name;
					const last = thread.messages.at(-1);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/chats/$id",
						params: { id: thread.id },
						search: { draft: "" },
						className: "flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-paper",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-baseline justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate text-sm font-bold text-ink",
											children: name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 text-xs text-muted",
											children: last ? postedAgo(last.at) : ""
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-0.5 block truncate text-xs font-semibold text-navy",
										children: listing?.title ?? "Ad removed"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-0.5 block truncate text-xs text-muted",
										children: last?.text ?? "Start the conversation"
									})
								]
							}),
							thread.unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-6 place-items-center rounded-full bg-navy font-mono text-xs font-bold text-surface",
								children: thread.unread
							}) : null
						]
					}) }, thread.id);
				})
			})]
		})
	});
}
export { ChatsPage as component };
