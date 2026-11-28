import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Send } from "../_libs/lucide-react.mjs";
import { D as clockTime, N as replyFor, P as sellerFor, T as buyerFollowUp, i as Route$2, m as ScreenHeader, v as cn, y as useMarket } from "./router-C4hXMhoV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chats._id-UUeuJhnd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QUICK = [
	"Is this still available?",
	"What's your last price?",
	"Can we meet today?"
];
function ThreadPage() {
	const { id } = Route$2.useParams();
	const { draft } = Route$2.useSearch();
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
	if (!thread || !listing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Chat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-10 text-center text-sm font-bold text-muted",
		children: "This chat is gone."
	})] });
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
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
				title: name,
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/listing/$id",
					params: { id: listing.id },
					className: "max-w-28 truncate pr-2 text-xs font-extrabold text-navy",
					children: "View ad"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/listing/$id",
				params: { id: listing.id },
				className: "flex items-center gap-3 border-b border-line bg-surface px-4 py-2",
				children: [listing.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.images[0],
					alt: "",
					className: "size-10 rounded-control object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-control bg-brand-soft text-xs font-extrabold text-navy",
					children: "Job"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm font-extrabold",
						children: listing.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block text-xs font-bold text-muted",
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
						className: "text-center text-sm font-semibold text-muted",
						children: "Say hello about this ad."
					}) : null,
					thread.messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("flex", message.from === "me" ? "justify-end" : "justify-start"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("bubble rounded-card px-3 py-2", message.from === "me" ? "bg-navy text-surface" : "border border-line bg-surface text-ink"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: message.text
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-1 text-right text-xs font-bold", message.from === "me" ? "text-brand-soft" : "text-muted"),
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
					className: "h-9 shrink-0 rounded-full border border-line bg-surface px-3 text-xs font-extrabold text-navy",
					children: prompt
				}, prompt))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "safe-bottom flex items-center gap-2 border-t border-line bg-paper px-3 pt-2",
				onSubmit: (event) => {
					event.preventDefault();
					send(text);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "Write a message",
					className: "h-12 min-w-0 flex-1 rounded-control border border-line bg-surface px-3 font-semibold outline-none focus:border-navy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					"aria-label": "Send",
					className: "grid size-12 place-items-center rounded-control bg-navy text-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-5" })
				})]
			})
		]
	});
}
//#endregion
export { ThreadPage as component };
