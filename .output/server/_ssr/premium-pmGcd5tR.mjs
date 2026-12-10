import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Plus, E as Minus, H as Crown, S as Receipt, U as CreditCard, et as Check, m as ShieldCheck, o as Trash2, s as Sparkles } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { B as postedAgo, L as formatInr, S as cn, d as useMarket, j as PREMIUM_PLANS, k as FEATURED_BOOST_PRODUCT, v as ScreenHeader, x as press } from "./router-CoSCa8V5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/premium-pmGcd5tR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PremiumPage() {
	const cart = useMarket((s) => s.cart);
	const orders = useMarket((s) => s.orders);
	const subscriptions = useMarket((s) => s.subscriptions);
	const listings = useMarket((s) => s.listings);
	const properties = useMarket((s) => s.properties);
	const featuredFeeInr = useMarket((s) => s.platformSettings.featuredFeeInr);
	const addToCart = useMarket((s) => s.addToCart);
	const updateCartQty = useMarket((s) => s.updateCartQty);
	const removeFromCart = useMarket((s) => s.removeFromCart);
	const checkout = useMarket((s) => s.checkout);
	const cancelSubscription = useMarket((s) => s.cancelSubscription);
	const [selectedTarget, setSelectedTarget] = (0, import_react.useState)(() => {
		return listings.find((l) => l.status === "active" && !l.featured)?.id ?? listings[0]?.id ?? "";
	});
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("Simulated UPI");
	const [lastOrder, setLastOrder] = (0, import_react.useState)(null);
	const activeSubIds = new Set(subscriptions.filter((s) => s.status === "active").map((s) => s.planId));
	const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
	const gst = Math.round(subtotal * .18);
	const total = subtotal + gst;
	const boostCandidates = [...listings.filter((l) => l.status === "active").slice(0, 10).map((l) => ({
		id: l.id,
		label: `${l.title} · ${l.city}`,
		kind: "Marketplace",
		featured: Boolean(l.featured)
	})), ...properties.slice(0, 8).map((p) => ({
		id: p.id,
		label: `${p.title} · ${p.city}`,
		kind: "Real Estate",
		featured: Boolean(p.featured)
	}))];
	const handleAddPlan = (planId) => {
		addToCart(planId);
		toast.success("Added package to cart");
	};
	const handleAddBoost = () => {
		if (!selectedTarget) {
			toast.error("Select a listing or property first");
			return;
		}
		addToCart("featured-boost", selectedTarget);
		toast.success("Featured boost added to cart");
	};
	const handleCheckout = () => {
		const order = checkout(paymentMethod);
		if (!order) return;
		setLastOrder(order);
		toast.success(`Simulated payment complete · ${order.id}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
				title: "Premium & Billing",
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/account",
					search: { section: "cart" },
					className: "px-2 text-xs font-semibold text-navy",
					children: [
						"Cart (",
						cart.reduce((s, i) => s + i.qty, 0),
						")"
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-brand",
							children: "Falcon Growth & Memberships"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-2xl font-bold tracking-tight text-ink md:text-3xl",
							children: "Premium Plans, Boosts & Billing"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 max-w-2xl text-sm text-muted",
							children: "Unlock priority property site visits, agency inspection reports, auto-bumping seller tools, and multi-city storefront quotas."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-control border border-line bg-brand-soft px-3.5 py-2 text-xs font-medium text-navy",
						children: "Prototype mode · Payments and GST invoices are simulated with zero real charge"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold tracking-tight text-ink",
						children: "Membership & Business Packages"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4",
						children: PREMIUM_PLANS.map((plan) => {
							const isSubscribed = activeSubIds.has(plan.id);
							const inCart = cart.some((c) => c.planId === plan.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: cn("flex flex-col justify-between rounded-card border bg-surface p-5 card-elevated", isSubscribed ? "border-navy" : "border-line"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-bold text-ink",
											children: plan.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-xs text-muted",
											children: plan.audience
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: cn("size-5 shrink-0", isSubscribed ? "text-navy" : "text-brand") })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex items-baseline gap-1.5 border-b border-line pb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-2xl font-bold tabular-nums text-ink",
											children: formatInr(plan.price)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted",
											children: plan.cadence
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
										className: "mt-4 space-y-2 border-b border-line pb-4 text-xs",
										children: plan.limits.map((limit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-muted",
												children: limit.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "font-mono font-semibold tabular-nums text-ink",
												children: limit.value
											})]
										}, limit.label))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 space-y-2 text-xs text-ink",
										children: plan.features.map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 size-3.5 shrink-0 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feat })]
										}, feat))
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 pt-2",
									children: isSubscribed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-11 items-center justify-center rounded-control border border-navy bg-brand-soft text-xs font-semibold text-navy",
										children: "Active subscription"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleAddPlan(plan.id),
										className: cn(press, "h-11 w-full rounded-control text-sm font-semibold transition-colors", inCart ? "border border-navy bg-brand-soft text-navy" : "bg-navy text-surface hover:bg-navy/90"),
										children: inCart ? "Add another to cart" : "Add to cart"
									})
								})]
							}, plan.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-8 grid gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6 lg:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5 card-elevated",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-brand",
											children: "Instant Visibility"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-0.5 text-lg font-bold text-ink",
											children: FEATURED_BOOST_PRODUCT.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: "Pin any active Marketplace ad or Real Estate property to the Featured strip and top of search for 14 days."
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xl font-bold tabular-nums text-navy",
											children: formatInr(featuredFeeInr)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted",
											children: "per boost"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-col gap-3 sm:flex-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										"aria-label": "Select listing or property to boost",
										value: selectedTarget,
										onChange: (e) => setSelectedTarget(e.target.value),
										className: "h-11 flex-1 rounded-control border border-line bg-paper px-3 text-sm font-medium text-ink outline-none focus:border-navy",
										children: boostCandidates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: item.id,
											children: [
												"[",
												item.kind,
												"] ",
												item.label,
												" ",
												item.featured ? "(Currently Featured)" : ""
											]
										}, item.id))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleAddBoost,
										className: cn(press, "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-control bg-brand px-5 text-sm font-semibold text-surface hover:bg-brand/90"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), "Add boost"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-ink",
									children: "Active & Recent Memberships"
								}), subscriptions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: "No subscriptions yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 divide-y divide-line",
									children: subscriptions.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 py-3 text-sm",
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
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("text-xs font-semibold", sub.status === "active" ? "text-navy" : "text-muted"),
												children: sub.status === "active" ? "Active" : "Cancelled"
											}), sub.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													cancelSubscription(sub.id);
													toast("Subscription cancelled");
												},
												className: "min-h-9 rounded-control border border-line px-3 text-xs font-semibold text-muted hover:text-ink",
												children: "Cancel"
											}) : null]
										})]
									}, sub.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-line bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-ink",
										children: "Invoices & Simulated Billing"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/account",
										search: { section: "billing" },
										className: "text-xs font-semibold text-navy hover:underline",
										children: "Full billing history"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-line text-muted",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 pr-3 font-semibold",
													children: "Invoice"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 pr-3 font-semibold",
													children: "Items"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 pr-3 font-semibold",
													children: "Method"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 text-right font-semibold",
													children: "Total (incl. GST)"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-line",
											children: orders.map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 pr-3 font-mono font-semibold text-ink",
													children: [ord.id, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-sans text-[11px] font-normal text-muted",
														children: postedAgo(ord.createdAt)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 pr-3 text-ink",
													children: ord.items.map((i) => `${i.qty}× ${i.title}`).join(", ")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 pr-3 text-muted",
													children: ord.paymentMethod
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 text-right font-mono font-semibold tabular-nums text-ink",
													children: formatInr(ord.total)
												})
											] }, ord.id))
										})]
									})
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "lg:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sticky top-20 rounded-card border border-line bg-surface p-5 card-elevated",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-line pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-ink",
										children: "Checkout Cart"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-semibold text-muted",
										children: [cart.reduce((s, i) => s + i.qty, 0), " items"]
									})]
								}),
								cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-8 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "mx-auto size-8 text-muted" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm font-semibold text-ink",
											children: "Your cart is empty"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted",
											children: "Select a membership package or featured boost to test checkout."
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
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-mono text-xs text-muted tabular-nums",
													children: [formatInr(item.unitPrice), " each"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": "Decrease quantity",
														onClick: () => updateCartQty(item.id, item.qty - 1),
														className: "grid size-8 place-items-center rounded-control border border-line hover:bg-paper",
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
														className: "grid size-8 place-items-center rounded-control border border-line hover:bg-paper",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": "Remove item",
														onClick: () => removeFromCart(item.id),
														className: "grid size-8 place-items-center rounded-control text-muted hover:text-ink",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
													})
												]
											})]
										}, item.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 space-y-1.5 border-t border-line pt-3 text-sm",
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
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estimated GST (18%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatInr(gst)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between border-t border-line pt-2 text-base font-bold text-ink",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total payable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatInr(total)
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mb-1.5 text-xs font-semibold text-muted",
											children: "Simulated Payment Method"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-1.5",
											children: [
												"Simulated UPI",
												"Simulated Card",
												"Agency Credit"
											].map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setPaymentMethod(method),
												className: cn("min-h-10 rounded-control border px-2 text-xs font-semibold transition-colors", paymentMethod === method ? "border-navy bg-brand-soft text-navy" : "border-line bg-paper text-muted hover:text-ink"),
												children: method.replace("Simulated ", "")
											}, method))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleCheckout,
										className: cn(press, "mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-control bg-navy text-sm font-semibold text-surface hover:bg-navy/90"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }),
											"Complete Simulated Checkout · ",
											formatInr(total)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-center text-[11px] text-muted",
										children: "Simulated Prototype Checkout — No real payment is charged."
									})
								] }),
								lastOrder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 rounded-control border border-navy/30 bg-brand-soft p-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 font-bold text-navy",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }),
											"Simulated Receipt Issued · ",
											lastOrder.id
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-ink",
										children: "Subscriptions and Featured Boosts in this order are now active on your Falcon prototype profile."
									})]
								}) : null
							]
						})
					})]
				})
			]
		})]
	});
}
export { PremiumPage as component };
