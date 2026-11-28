import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as MessageCircle } from "../_libs/lucide-react.mjs";
import { P as sellerFor, c as Avatar, d as EmptyState, h as TextLink, j as postedAgo, y as useMarket } from "./router-C4hXMhoV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chats.index-Crxvhzvj.js
var import_jsx_runtime = require_jsx_runtime();
function ChatsPage() {
	const threads = useMarket((state) => state.threads);
	const listings = useMarket((state) => state.listings);
	const profile = useMarket((state) => state.profile);
	const ordered = [...threads].sort((a, b) => {
		const at = a.messages.at(-1)?.at ?? 0;
		return (b.messages.at(-1)?.at ?? 0) - at;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-20 border-b border-line bg-paper/95 px-4 py-4 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-extrabold",
				children: "Chats"
			})
		}), ordered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-7" }),
			title: "No chats yet",
			body: "Open an ad and message the seller. The thread will land here.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
				to: "/",
				children: "Browse ads"
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: ordered.map((thread) => {
			const listing = listings.find((item) => item.id === thread.listingId);
			const seller = sellerFor(thread.sellerId, profile);
			const name = thread.peerName ?? seller.name;
			const last = thread.messages.at(-1);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "border-b border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/chats/$id",
					params: { id: thread.id },
					search: { draft: "" },
					className: "flex items-center gap-3 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate font-extrabold",
										children: name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 text-xs font-bold text-muted",
										children: last ? postedAgo(last.at) : ""
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block truncate text-xs font-bold text-navy",
									children: listing?.title ?? "Ad removed"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block truncate text-sm font-semibold text-muted",
									children: last?.text ?? "Start the conversation"
								})
							]
						}),
						thread.unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-6 place-items-center rounded-full bg-navy text-xs font-extrabold text-surface",
							children: thread.unread
						}) : null
					]
				})
			}, thread.id);
		}) })]
	});
}
//#endregion
export { ChatsPage as component };
