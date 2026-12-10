import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Send } from "../_libs/lucide-react.mjs";
import { M as buyerFollowUp, P as clockTime, S as cn, U as replyFor, W as sellerFor, a as Route$4, d as useMarket, v as ScreenHeader } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/chats._id--M4s3R-d.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QUICK = [
	"Is this still available?",
	"What's your last price?",
	"Can we meet today?"
];
function ThreadPage() {
	const { id } = Route$4.useParams();
	const { draft } = Route$4.useSearch();
	const thread = useMarket((state) => state.threads.find((item) => item.id === id));
	const listing = useMarket((state) => state.listings.find((item) => item.id === thread?.listingId));
	const profile = useMarket((state) => state.profile);
	const sendMessage = useMarket((state) => state.sendMessage);
	const markRead = useMarket((state) => state.markRead);
	const [text, setText] = (0, import_react.useState)(draft);
	const end = (0, import_react.useRef)(null);
	const replyTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		markRead(id);
	}, [
		id,
		markRead,
		thread?.messages.length
	]);
	(0, import_react.useEffect)(() => {
		end.current?.scrollIntoView({ block: "end" });
	}, [thread?.messages.length]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (replyTimer.current) window.clearTimeout(replyTimer.current);
		};
	}, []);
	if (!thread || !listing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Chat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 py-10 text-center text-sm font-semibold text-muted",
			children: "This chat is gone."
		})]
	});
	const seller = sellerFor(thread.sellerId, profile);
	const name = thread.peerName ?? (listing.sellerId === "me" ? "Buyer" : seller.name);
	const mine = listing.sellerId === "me";
	const send = (body) => {
		const value = body.trim();
		if (!value) return;
		sendMessage(thread.id, value, "me");
		setText("");
		const reply = mine ? buyerFollowUp(value, listing) : replyFor(value, listing);
		if (replyTimer.current) window.clearTimeout(replyTimer.current);
		replyTimer.current = window.setTimeout(() => {
			sendMessage(thread.id, reply, "them");
			markRead(thread.id);
		}, 700);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex h-[calc(100dvh-4rem)] max-w-3xl flex-col md:my-4 md:h-[calc(100dvh-7rem)] md:overflow-hidden md:rounded-card md:border md:border-line md:bg-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
				title: name,
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/listing/$id",
					params: { id: listing.id },
					className: "max-w-28 truncate pr-2 text-xs font-semibold text-navy",
					children: "View ad"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/listing/$id",
				params: { id: listing.id },
				className: "flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5 hover:bg-paper",
				children: [listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: "",
					className: "size-10 rounded-control object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-control bg-brand-soft text-xs font-bold text-navy",
					children: "Job"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm font-semibold text-ink",
						children: listing.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block text-xs text-muted",
						children: [
							listing.area,
							", ",
							listing.city
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-4",
				children: [
					thread.messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm text-muted",
						children: "Say hello about this ad."
					}) : null,
					thread.messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("flex", message.from === "me" ? "justify-end" : "justify-start"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("bubble rounded-card px-3.5 py-2.5", message.from === "me" ? "bg-navy text-surface" : "border border-line bg-surface text-ink"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: message.text
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-1 text-right text-[11px]", message.from === "me" ? "text-brand-soft" : "text-muted"),
								suppressHydrationWarning: true,
								children: clockTime(message.at)
							})]
						})
					}, message.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: end })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar flex gap-2 overflow-x-auto px-3 pb-2",
				children: QUICK.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => send(prompt),
					className: "h-9 shrink-0 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-navy hover:bg-brand-soft",
					children: prompt
				}, prompt))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "safe-bottom flex items-center gap-2 border-t border-line bg-paper/95 px-3 py-2 backdrop-blur-md",
				onSubmit: (event) => {
					event.preventDefault();
					send(text);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "Write a message",
					className: "h-11 min-w-0 flex-1 rounded-control border border-line bg-surface px-3.5 text-sm outline-none transition-[border-color,box-shadow] focus:border-navy focus:shadow-[0_0_0_3px_rgb(10_61_122_/_0.12)]"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					"aria-label": "Send",
					className: "grid size-11 place-items-center rounded-control bg-navy text-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
				})]
			})
		]
	});
}
export { ThreadPage as component };
