import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Yt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Plus, F as IndianRupee, K as ClipboardCheck, T as Package, X as CircleCheck, at as Calculator, i as UserPlus, m as ShieldCheck, z as Handshake } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as authClient } from "./client-CUr4kPB-.mjs";
import { Jt as literal, Ut as _enum, Xt as number, Zt as object, en as string, tn as uuid } from "../_libs/@better-auth/core+[...].mjs";
import { B as postedAgo, D as CONDITIONS, E as CITIES, G as MEDIA, I as estimateValuation, L as formatInr, S as cn, T as CATEGORIES, b as fieldClass, d as useMarket, g as Field, x as press } from "./router-CoSCa8V5.mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-RvNsrDm6.mjs";
// node_modules/.nitro/vite/services/ssr/assets/agency-panel-BKXIm6cM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FalconSignIn() {
	const [register, setRegister] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-3 rounded-card border border-line bg-surface p-4",
		onSubmit: async (e) => {
			e.preventDefault();
			const data = new FormData(e.currentTarget);
			setBusy(true);
			try {
				const email = String(data.get("email")), password = String(data.get("password"));
				const result = register ? await authClient.signUp.email({
					email,
					password,
					name: String(data.get("name"))
				}) : await authClient.signIn.email({
					email,
					password
				});
				if (result.error) throw new Error(result.error.message);
				toast.success(register ? "Account created" : "Signed in");
			} catch (err) {
				toast.error(err instanceof Error ? err.message : "Sign-in failed");
			} finally {
				setBusy(false);
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-extrabold",
				children: register ? "Create your Falcon account" : "Sign in to Falcon"
			}),
			register && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "h-11 w-full rounded-control border border-line bg-surface px-3.5 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted focus:border-navy focus:shadow-[0_0_0_3px_rgb(10_61_122_/_0.12)]",
					name: "name",
					required: true,
					maxLength: 80,
					autoComplete: "name"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					type: "email",
					name: "email",
					required: true,
					autoComplete: "email"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					type: "password",
					name: "password",
					required: true,
					minLength: 8,
					maxLength: 128,
					autoComplete: register ? "new-password" : "current-password"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				disabled: busy,
				className: "w-full rounded-control bg-navy p-3 font-bold text-white",
				children: register ? "Create account" : "Sign in"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setRegister(!register),
				className: "text-sm font-bold text-navy",
				children: register ? "Already have an account? Sign in" : "New here? Create account"
			})
		]
	});
}
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var application = object({
	name: string().trim().min(2).max(80),
	phone: string().trim().regex(/^\+?[0-9]{10,15}$/),
	city: string().trim().min(2).max(80),
	experience: string().trim().min(10).max(1e3),
	consent: literal(true)
});
var deal = object({
	title: string().trim().min(3).max(160),
	direction: _enum(["buy", "sell"]),
	amount: number().int().positive().max(1e8)
});
var getAgency = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("4612800fd24dca2b7df39f690d97064e7d8c1f1e3b9379bd5bc548d7f4c0352e"));
var applyAgency = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(application).handler(createSsrRpc("2687462de905e8b8f0415ee8cc7c69aaeee388e3c4c3c0bf8bd203f25b89267b"));
var submitDeal = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(deal).handler(createSsrRpc("33c1160cfd6e8bd7da13c06037ffda5d0c17b32b58b77e4bf81cdf1b4abed5ab"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	userId: string().min(1),
	status: _enum([
		"approved",
		"rejected",
		"suspended"
	])
})).handler(createSsrRpc("19a9f078f650e3b24fb94f5b325e3c57e8801cf2d12f090ad6f4916931996870"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: uuid(),
	status: _enum([
		"accepted",
		"completed",
		"declined"
	])
})).handler(createSsrRpc("392a22733d8b146864ba2d47eb431c4bab8176fba810c62745f38228ec4e20eb"));
function AgencyPanel() {
	const { user } = useCurrentUserState();
	const [serverData, setServerData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (user && !user.isDevFallback) getAgency().then((v) => {
			if (active) setServerData(v);
		}).catch(() => void 0);
		return () => {
			active = false;
		};
	}, [user]);
	const localAgency = useMarket((s) => s.localAgency);
	const applyLocalAgency = useMarket((s) => s.applyLocalAgency);
	const setLocalAgencyStatus = useMarket((s) => s.setLocalAgencyStatus);
	const agencyLeads = useMarket((s) => s.agencyLeads);
	const addAgencyLead = useMarket((s) => s.addAgencyLead);
	const updateLeadStage = useMarket((s) => s.updateLeadStage);
	const agencyInventory = useMarket((s) => s.agencyInventory);
	const addAgencyInventory = useMarket((s) => s.addAgencyInventory);
	const setInventoryStatus = useMarket((s) => s.setInventoryStatus);
	const agencyDeals = useMarket((s) => s.agencyDeals);
	const submitLocalDeal = useMarket((s) => s.submitLocalDeal);
	const payoutRequests = useMarket((s) => s.payoutRequests);
	const requestPayout = useMarket((s) => s.requestPayout);
	const defaultRate = useMarket((s) => s.platformSettings.commissionPercent);
	const [tab, setTab] = (0, import_react.useState)(localAgency.status === "approved" ? "workbench" : "apply");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [valCategory, setValCategory] = (0, import_react.useState)("electronics");
	const [valCondition, setValCondition] = (0, import_react.useState)("like-new");
	const [valAge, setValAge] = (0, import_react.useState)("1");
	const [valBase, setValBase] = (0, import_react.useState)("85000");
	const [dealTitle, setDealTitle] = (0, import_react.useState)("");
	const [dealDirection, setDealDirection] = (0, import_react.useState)("buy");
	const [dealAmount, setDealAmount] = (0, import_react.useState)("");
	const [leadSeller, setLeadSeller] = (0, import_react.useState)("");
	const [leadTitle, setLeadTitle] = (0, import_react.useState)("");
	const [leadCity, setLeadCity] = (0, import_react.useState)("Mumbai");
	const [leadAsking, setLeadAsking] = (0, import_react.useState)("");
	const [leadNotes, setLeadNotes] = (0, import_react.useState)("");
	const [invTitle, setInvTitle] = (0, import_react.useState)("");
	const [invCategory, setInvCategory] = (0, import_react.useState)("mobiles");
	const [invCost, setInvCost] = (0, import_react.useState)("");
	const [invList, setInvList] = (0, import_react.useState)("");
	const [invGrade, setInvGrade] = (0, import_react.useState)("A+");
	const [payoutAmount, setPayoutAmount] = (0, import_react.useState)("");
	const [payoutDest, setPayoutDest] = (0, import_react.useState)("riya.sen@okicici");
	const effectiveRate = localAgency.commissionRate || defaultRate;
	const valuation = estimateValuation({
		category: valCategory,
		condition: valCondition,
		ageYears: Math.max(0, Number(valAge) || 0),
		basePrice: Math.max(500, Number(valBase) || 0),
		commissionRate: effectiveRate
	});
	const completedCommissions = agencyDeals.filter((d) => d.status === "completed").reduce((sum, d) => sum + d.commissionAmount, 0);
	const pendingCommissions = agencyDeals.filter((d) => d.status === "accepted" || d.status === "submitted").reduce((sum, d) => sum + d.commissionAmount, 0);
	const withdrawnOrPendingPayouts = payoutRequests.filter((p) => p.status !== "rejected").reduce((sum, p) => sum + p.amount, 0);
	const availablePayout = Math.max(0, completedCommissions - withdrawnOrPendingPayouts);
	const isApproved = localAgency.status === "approved" || serverData?.mine?.status === "approved";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-stretch overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between p-6 lg:col-span-7 lg:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-navy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "size-4" }), " Falcon Authorized Partner Network"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold text-muted capitalize",
								children: [
									"Status: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-ink",
										children: localAgency.status
									}),
									" ·",
									" ",
									localAgency.tier
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
							children: "Source, inspect, value, and trade on behalf of Falcon."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "Manage local seller leads, log standardized device and property inspections, submit buy/sell transactions, and track transparent prototype commissions."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap items-center gap-2",
						children: [
							["workbench", "Valuation & Deals"],
							["leads", `Leads (${agencyLeads.length})`],
							["inventory", `Inventory (${agencyInventory.length})`],
							["payouts", "Commissions & Payouts"],
							["apply", "Partner Onboarding"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTab(id),
							className: cn("h-10 rounded-control px-3.5 text-xs font-semibold whitespace-nowrap transition-colors", tab === id ? "bg-navy text-surface" : "border border-line bg-paper text-ink hover:border-navy/40"),
							children: label
						}, id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative hidden lg:col-span-5 lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: MEDIA.agencyInspection,
						alt: "Falcon Agency specialist inspecting devices",
						referrerPolicy: "no-referrer",
						className: "h-full w-full object-cover"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Active sourcing leads",
						value: String(agencyLeads.length)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Agency inventory",
						value: String(agencyInventory.filter((i) => i.status === "in-stock").length),
						sub: "units in stock"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Pending deal commissions",
						value: formatInr(pendingCommissions),
						sub: `${effectiveRate}% partner rate`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Available to withdraw",
						value: formatInr(availablePayout),
						sub: "Simulated payouts"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-brand-soft/60 px-4 py-3 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 shrink-0 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Prototype Partner Mode:" }),
						" Previewing as",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "capitalize",
							children: localAgency.status
						}),
						" partner (",
						localAgency.name,
						").",
						user && !user.isDevFallback ? " Connected to live account session." : ""
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2",
					children: localAgency.status !== "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setLocalAgencyStatus("approved");
							setTab("workbench");
							toast.success("Prototype partner access activated");
						},
						className: "rounded-control bg-navy px-3 py-1.5 font-semibold text-surface",
						children: "Simulate Approved Partner"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setLocalAgencyStatus("none");
							setTab("apply");
							toast("Switched to new applicant view");
						},
						className: "rounded-control border border-line bg-surface px-3 py-1.5 font-semibold text-ink",
						children: "Preview Applicant Form"
					})
				})]
			}),
			tab === "workbench" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "size-4 text-navy" }), " Inspection & Valuation Calculator"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Category",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: valCategory,
										onChange: (e) => setValCategory(e.target.value),
										className: fieldClass,
										children: CATEGORIES.filter((c) => c.slug !== "jobs" && c.slug !== "property").map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: c.slug,
											children: c.label
										}, c.slug))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Inspected condition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: valCondition,
										onChange: (e) => setValCondition(e.target.value),
										className: fieldClass,
										children: CONDITIONS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: c.id,
											children: c.label
										}, c.id))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Age (years)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										value: valAge,
										onChange: (e) => setValAge(e.target.value.replace(/[^\d.]/g, "")),
										className: fieldClass
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Original / market price (₹)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										value: valBase,
										onChange: (e) => setValBase(e.target.value.replace(/[^\d]/g, "")),
										className: fieldClass
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-3 rounded-control border border-line bg-paper p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-medium text-muted",
									children: "Falcon Buy Offer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-base font-bold text-ink tabular-nums",
									children: formatInr(valuation.buyOffer)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-medium text-muted",
									children: "Target Resale"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-base font-bold text-navy tabular-nums",
									children: formatInr(valuation.resaleEstimate)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-medium text-muted",
									children: [
										"Commission (",
										effectiveRate,
										"%)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-base font-bold text-emerald-700 tabular-nums",
									children: formatInr(valuation.partnerCommission)
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setDealTitle(`Inspected ${valCategory} (${valCondition})`);
								setDealAmount(String(valuation.buyOffer));
								setDealDirection("buy");
								toast("Loaded valuation into deal submission");
							},
							className: cn(press, "h-10 w-full rounded-control border border-line bg-surface text-xs font-semibold text-navy hover:bg-paper"),
							children: "Use valuation in transaction form"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4 text-navy" }), " Submit Buy / Sell Opportunity"]
						}),
						!isApproved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-control border border-line bg-paper p-4 text-sm text-muted",
							children: "Partner approval is required before submitting deals. Apply in Partner Onboarding or toggle Simulated Approved Partner above."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "space-y-3",
							onSubmit: async (e) => {
								e.preventDefault();
								const amount = Number(dealAmount);
								if (dealTitle.trim().length < 3 || !Number.isFinite(amount) || amount <= 0) {
									toast("Enter valid product details and amount");
									return;
								}
								setBusy(true);
								try {
									submitLocalDeal({
										title: dealTitle.trim(),
										direction: dealDirection,
										amount
									});
									if (user && !user.isDevFallback && serverData?.mine?.status === "approved") await submitDeal({ data: {
										title: dealTitle.trim(),
										direction: dealDirection,
										amount
									} });
									setDealTitle("");
									setDealAmount("");
									toast.success("Opportunity submitted for Falcon review");
								} finally {
									setBusy(false);
								}
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Product & inspection summary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: dealTitle,
										onChange: (e) => setDealTitle(e.target.value),
										placeholder: "e.g. iPad Pro M2 256 GB — Grade A+",
										className: fieldClass,
										required: true,
										minLength: 3
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Transaction direction",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: dealDirection,
											onChange: (e) => setDealDirection(e.target.value),
											className: fieldClass,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "buy",
												children: "Buy / Source for Falcon"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "sell",
												children: "Sell on behalf of Falcon"
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Proposed amount (₹)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											inputMode: "numeric",
											value: dealAmount,
											onChange: (e) => setDealAmount(e.target.value.replace(/[^\d]/g, "")),
											placeholder: "45000",
											className: fieldClass,
											required: true
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: busy,
									className: cn(press, "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
									children: "Submit deal for approval"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-line pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-2.5 text-xs font-semibold text-muted",
								children: "Recent deal submissions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: agencyDeals.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-control border border-line bg-paper px-3.5 py-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate font-semibold text-ink",
											children: d.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted",
											children: [
												d.direction.toUpperCase(),
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatInr(d.amount)
												}),
												" · Comm",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatInr(d.commissionAmount)
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("shrink-0 font-semibold capitalize", d.status === "completed" ? "text-emerald-700" : d.status === "accepted" ? "text-navy" : d.status === "declined" ? "text-red-700" : "text-amber-700"),
										children: d.status
									})]
								}, d.id))
							})]
						})
					]
				})]
			}) : null,
			tab === "leads" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-4 lg:self-start",
					onSubmit: (e) => {
						e.preventDefault();
						const asking = Number(leadAsking) || 1e4;
						addAgencyLead({
							sellerName: leadSeller.trim(),
							itemTitle: leadTitle.trim(),
							category: "electronics",
							city: leadCity,
							askingPrice: asking,
							estimatedResale: Math.round(asking * 1.18),
							stage: "sourced",
							inspectionNotes: leadNotes.trim() || "Initial sourcing lead logged."
						});
						setLeadSeller("");
						setLeadTitle("");
						setLeadAsking("");
						setLeadNotes("");
						toast.success("Lead added to pipeline");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 text-navy" }), " Log sourcing lead"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Seller name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: leadSeller,
								onChange: (e) => setLeadSeller(e.target.value),
								className: fieldClass,
								required: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Item / asset",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: leadTitle,
								onChange: (e) => setLeadTitle(e.target.value),
								className: fieldClass,
								placeholder: "e.g. Canon EOS R6 Body",
								required: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "City",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: leadCity,
									onChange: (e) => setLeadCity(e.target.value),
									className: fieldClass,
									children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Seller ask (₹)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									inputMode: "numeric",
									value: leadAsking,
									onChange: (e) => setLeadAsking(e.target.value.replace(/[^\d]/g, "")),
									className: fieldClass,
									required: true
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Inspection notes",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: leadNotes,
								onChange: (e) => setLeadNotes(e.target.value),
								className: cn(fieldClass, "h-20 resize-none py-2")
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: cn(press, "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
							children: "Add lead"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3 lg:col-span-8",
					children: agencyLeads.map((lead) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-card border border-line bg-surface p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: [
											lead.sellerName,
											" · ",
											lead.city,
											" · ",
											postedAgo(lead.createdAt)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-0.5 text-base font-bold text-ink",
										children: lead.itemTitle
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right font-mono text-xs tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted",
											children: ["Ask: ", formatInr(lead.askingPrice)]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold text-navy",
											children: ["Est. Resale: ", formatInr(lead.estimatedResale)]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted",
									children: lead.inspectionNotes
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 flex flex-wrap gap-1.5",
									children: [
										"sourced",
										"inspected",
										"valued",
										"acquired",
										"listed"
									].map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											updateLeadStage(lead.id, stage);
											toast(`Lead moved to ${stage}`);
										},
										className: cn("h-8 rounded-control px-2.5 text-[11px] font-semibold capitalize transition-colors", lead.stage === stage ? "bg-navy text-surface" : "border border-line bg-paper text-muted hover:text-ink"),
										children: stage
									}, stage))
								})
							]
						}, lead.id);
					})
				})]
			}) : null,
			tab === "inventory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-4 lg:self-start",
					onSubmit: (e) => {
						e.preventDefault();
						addAgencyInventory({
							title: invTitle.trim(),
							category: invCategory,
							city: localAgency.city || "Mumbai",
							acquiredCost: Number(invCost) || 15e3,
							listPrice: Number(invList) || 19500,
							grade: invGrade,
							status: "in-stock"
						});
						setInvTitle("");
						setInvCost("");
						setInvList("");
						toast.success("Inventory item recorded");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-4 text-navy" }), " Add verified inventory"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Product title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: invTitle,
								onChange: (e) => setInvTitle(e.target.value),
								className: fieldClass,
								required: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Category",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: invCategory,
									onChange: (e) => setInvCategory(e.target.value),
									className: fieldClass,
									children: CATEGORIES.filter((c) => c.slug !== "jobs").map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c.slug,
										children: c.label
									}, c.slug))
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Inspection grade",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: invGrade,
									onChange: (e) => setInvGrade(e.target.value),
									className: fieldClass,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "A+",
											children: "Grade A+"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "A",
											children: "Grade A"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "B",
											children: "Grade B"
										})
									]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Acquired cost (₹)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									inputMode: "numeric",
									value: invCost,
									onChange: (e) => setInvCost(e.target.value.replace(/[^\d]/g, "")),
									className: fieldClass,
									required: true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Target list (₹)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									inputMode: "numeric",
									value: invList,
									onChange: (e) => setInvList(e.target.value.replace(/[^\d]/g, "")),
									className: fieldClass,
									required: true
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: cn(press, "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
							children: "Add to inventory"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-card border border-line bg-surface lg:col-span-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "border-b border-line bg-paper text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold",
									children: "Item"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold",
									children: "Grade"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-right",
									children: "Acquired"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-right",
									children: "List Price"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold",
									children: "Status"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-line",
							children: agencyInventory.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-paper/60",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-ink",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted",
											children: item.city
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 font-mono font-semibold",
										children: item.grade
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-right font-mono tabular-nums",
										children: formatInr(item.acquiredCost)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-right font-mono font-semibold text-navy tabular-nums",
										children: formatInr(item.listPrice)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: item.status,
											onChange: (e) => setInventoryStatus(item.id, e.target.value),
											className: "h-8 rounded-control border border-line bg-paper px-2 text-xs font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "in-stock",
													children: "In stock"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "reserved",
													children: "Reserved"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "sold",
													children: "Sold"
												})
											]
										})
									})
								]
							}, item.id))
						})]
					})
				})]
			}) : null,
			tab === "payouts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "size-4 text-navy" }), " Request Simulated Payout"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-control border border-line bg-paper p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Available commission balance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-2xl font-bold text-navy tabular-nums",
									children: formatInr(availablePayout)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[11px] text-muted",
									children: "Transparent prototype simulation — no real bank settlement occurs."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "space-y-3",
							onSubmit: (e) => {
								e.preventDefault();
								const amt = Number(payoutAmount);
								if (!Number.isFinite(amt) || amt <= 0) {
									toast("Enter payout amount");
									return;
								}
								if (amt > availablePayout) {
									toast("Amount exceeds available balance");
									return;
								}
								requestPayout(amt, `${payoutDest} (Simulated)`);
								setPayoutAmount("");
								toast.success("Simulated payout request sent to Super Admin");
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Amount to withdraw (₹)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										value: payoutAmount,
										onChange: (e) => setPayoutAmount(e.target.value.replace(/[^\d]/g, "")),
										placeholder: String(availablePayout || 1e3),
										className: fieldClass,
										required: true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "UPI ID or Bank Reference",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: payoutDest,
										onChange: (e) => setPayoutDest(e.target.value),
										className: fieldClass,
										required: true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: availablePayout <= 0,
									className: cn(press, "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface"),
									children: "Submit payout request"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-ink",
						children: "Commission & Payout Ledger"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: payoutRequests.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-control border border-line bg-paper px-4 py-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-ink",
								children: p.upiOrBank
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted",
								children: [
									p.partnerName,
									" · ",
									postedAgo(p.createdAt)
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-sm font-bold text-ink tabular-nums",
									children: formatInr(p.amount)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("font-semibold capitalize", p.status === "simulated-paid" ? "text-emerald-700" : p.status === "rejected" ? "text-red-700" : "text-amber-700"),
									children: p.status.replace("-", " ")
								})]
							})]
						}, p.id))
					})]
				})]
			}) : null,
			tab === "apply" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4 text-navy" }), " Partner Program Architecture"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-3 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-4 shrink-0 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply with your city coverage, phone, and sourcing background." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-4 shrink-0 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Super Admin verifies and activates your authorized partner profile." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-4 shrink-0 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Inspect assets, propose Falcon buy/sell deals, and earn ",
										defaultRate,
										"% commission on completed trades."
									] })]
								})
							]
						}),
						!user || user.isDevFallback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-line pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs font-semibold text-muted",
								children: "Optional: sign in to sync your application with the server database"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FalconSignIn, {})]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3.5 rounded-card border border-line bg-surface p-5 lg:col-span-7",
					onSubmit: async (e) => {
						e.preventDefault();
						const f = new FormData(e.currentTarget);
						const payload = {
							name: String(f.get("name")),
							phone: String(f.get("phone")),
							city: String(f.get("city")),
							experience: String(f.get("experience"))
						};
						setBusy(true);
						try {
							applyLocalAgency(payload);
							if (user && !user.isDevFallback) await applyAgency({ data: {
								...payload,
								consent: true
							} });
							toast.success("Partner application submitted (pending review)");
						} catch {
							toast.success("Prototype partner application recorded");
						} finally {
							setBusy(false);
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-ink",
							children: "Apply to become a Falcon Partner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Full name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									name: "name",
									defaultValue: user?.displayName ?? localAgency.name,
									required: true,
									minLength: 2,
									maxLength: 80
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone number",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									name: "phone",
									type: "tel",
									defaultValue: localAgency.phone,
									required: true
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "City / primary service area",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								name: "city",
								defaultValue: localAgency.city,
								required: true,
								minLength: 2
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Sourcing & inspection experience",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: cn(fieldClass, "h-24 resize-none py-2.5"),
								name: "experience",
								defaultValue: localAgency.experience,
								required: true,
								minLength: 10
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-2 text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								required: true,
								defaultChecked: true,
								className: "mt-0.5 accent-navy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I acknowledge that partner onboarding is subject to verification and prototype payouts are simulated." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy,
							className: cn(press, "h-11 rounded-control bg-navy px-6 text-sm font-semibold text-surface"),
							children: "Submit partner application"
						})
					]
				})]
			}) : null
		]
	});
}
function KpiCard({ label, value, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-xl font-bold text-ink tabular-nums",
				children: value
			}),
			sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-[11px] text-muted",
				children: sub
			}) : null
		]
	});
}
export { FalconSignIn as n, useCurrentUserState as r, AgencyPanel as t };
