import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ChevronRight, h as LayoutGrid, o as Shield, y as Heart } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { S as CITIES, _ as press, f as Field, g as fieldClass, v as cn, y as useMarket } from "./router-C4hXMhoV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-3eUnK09P.js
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
		className: "mx-4 rounded-card border border-line bg-surface p-4",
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
				className: cn(press, "mt-3 h-12 w-full rounded-control bg-brand font-extrabold text-navy"),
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
function AccountPage() {
	const profile = useMarket((state) => state.profile);
	const setProfile = useMarket((state) => state.setProfile);
	const saved = useMarket((state) => state.saved.length);
	const reset = useMarket((state) => state.reset);
	const [safety, setSafety] = (0, import_react.useState)(false);
	const [askReset, setAskReset] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "px-4 pt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/falcon-logo.png",
						alt: "Falcon",
						className: "mx-auto w-40 rounded-card bg-surface"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-center text-xl font-extrabold",
						children: "Your stall"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm font-semibold text-muted",
						children: "Kept on this device. No account required."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstallCard, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3 px-4 py-5",
				onSubmit: (event) => {
					event.preventDefault();
					toast("Details saved");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: profile.name,
							onChange: (event) => setProfile({ name: event.target.value }),
							className: fieldClass,
							maxLength: 40
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Phone",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: profile.phone,
							onChange: (event) => setProfile({ phone: event.target.value }),
							className: fieldClass,
							inputMode: "tel",
							maxLength: 16
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "City you post from",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: profile.city,
							onChange: (event) => setProfile({ city: event.target.value }),
							className: cn(fieldClass, "appearance-none"),
							children: CITIES.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: city }, city))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Area",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: profile.area,
							onChange: (event) => setProfile({ area: event.target.value }),
							className: fieldClass,
							maxLength: 40
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: cn(press, "h-12 w-full rounded-control bg-navy font-extrabold text-surface"),
						children: "Save details"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-4 overflow-hidden rounded-card border border-line bg-surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						to: "/saved",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" }),
						label: "Saved ads",
						hint: String(saved)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						to: "/ads",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "size-5" }),
						label: "My ads"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSafety((open) => !open),
						className: "flex h-14 w-full items-center gap-3 border-t border-line px-3 text-left font-extrabold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-5 text-navy" }),
							"Safety tips",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: cn("ml-auto size-4 text-muted transition-transform", safety && "rotate-90") })
						]
					}),
					safety ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2 border-t border-line px-4 py-3 text-sm font-semibold text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Meet in a busy place, and tell someone where you are going." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Falcon will never ask for an OTP. Neither should a buyer." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Check the item, then pay. Avoid shipping money to a stranger." })
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-4 mt-4 rounded-card bg-brand-soft p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-extrabold text-navy",
					children: "About Falcon"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm font-semibold",
					children: "A local classifieds board. Browse what is nearby, post what you are done with, and chat before you meet."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-4",
				children: askReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							reset();
							setAskReset(false);
							toast("Demo board restored");
						},
						className: cn(press, "h-12 flex-1 rounded-control bg-navy text-sm font-extrabold text-surface"),
						children: "Restore sample ads"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setAskReset(false),
						className: cn(press, "h-12 flex-1 rounded-control border border-line text-sm font-extrabold"),
						children: "Cancel"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setAskReset(true),
					className: "h-11 w-full text-sm font-extrabold text-muted",
					children: "Reset this device"
				})
			})
		]
	});
}
function Row({ to, icon, label, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "flex h-14 items-center gap-3 border-t border-line px-3 font-extrabold first:border-t-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-navy",
				children: icon
			}),
			label,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-auto text-sm text-muted tabular-nums",
				children: hint
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-4 text-muted" }),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 text-muted" }) : null
		]
	});
}
//#endregion
export { AccountPage as component };
