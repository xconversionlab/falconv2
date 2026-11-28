import { i as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Check, _ as ImagePlus, t as X } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as CONDITIONS, S as CITIES, _ as press, f as Field, g as fieldClass, m as ScreenHeader, o as Route$5, u as CategoryIcon, v as cn, w as PHOTO_LIBRARY, x as CATEGORIES, y as useMarket } from "./router-C4hXMhoV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sell-AhC91idS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MAX_EDGE = 960;
var MAX_CHARS = 16e4;
async function filesToPhotos(files, already, limit = 4) {
	const room = Math.max(0, limit - already);
	const picked = files.filter((file) => file.type.startsWith("image/")).slice(0, room);
	const photos = [];
	for (const file of picked) photos.push(await compressPhoto(file));
	return {
		photos,
		skipped: files.length - picked.length
	};
}
async function compressPhoto(file) {
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
	const width = Math.max(1, Math.round(bitmap.width * scale));
	const height = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext("2d");
	if (!context) {
		bitmap.close();
		throw new Error("Could not read that photo");
	}
	context.drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	let quality = .72;
	let url = canvas.toDataURL("image/jpeg", quality);
	while (url.length > MAX_CHARS && quality > .45) {
		quality -= .08;
		url = canvas.toDataURL("image/jpeg", quality);
	}
	return url;
}
var STEPS = [
	"Category",
	"Details",
	"Place",
	"Photos"
];
function SellPage() {
	const { edit } = Route$5.useSearch();
	const navigate = useNavigate();
	const existing = useMarket((state) => state.listings.find((listing) => listing.id === edit && listing.sellerId === "me"));
	const profile = useMarket((state) => state.profile);
	const publish = useMarket((state) => state.publish);
	const updateListing = useMarket((state) => state.updateListing);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [step, setStep] = (0, import_react.useState)(0);
	const [category, setCategory] = (0, import_react.useState)("mobiles");
	const [title, setTitle] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [condition, setCondition] = (0, import_react.useState)("good");
	const [kind, setKind] = (0, import_react.useState)("sale");
	const [price, setPrice] = (0, import_react.useState)("");
	const [negotiable, setNegotiable] = (0, import_react.useState)(true);
	const [city, setCity] = (0, import_react.useState)(profile.city);
	const [area, setArea] = (0, import_react.useState)(profile.area);
	const [images, setImages] = (0, import_react.useState)([]);
	const [filled, setFilled] = (0, import_react.useState)(!edit);
	(0, import_react.useEffect)(() => {
		Promise.resolve(useMarket.persist.rehydrate()).finally(() => setHydrated(true));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!existing || filled) return;
		setCategory(existing.category);
		setTitle(existing.title);
		setDescription(existing.description);
		setCondition(existing.condition ?? "good");
		setKind(existing.kind);
		setPrice(String(existing.price));
		setNegotiable(existing.negotiable);
		setCity(existing.city);
		setArea(existing.area);
		setImages(existing.images);
		setStep(1);
		setFilled(true);
	}, [existing, filled]);
	if (edit && !hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Edit ad" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-10 text-center text-sm font-bold text-muted",
		children: "Opening your ad…"
	})] });
	if (edit && hydrated && !existing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Edit ad" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-10 text-center text-sm font-bold text-muted",
		children: "That ad is not yours to edit."
	})] });
	const library = PHOTO_LIBRARY[category] ?? [];
	const isJob = category === "jobs";
	const resolvedKind = isJob ? "job" : category === "property" ? kind : "sale";
	const next = () => {
		if (step === 0 && !category) {
			toast("Pick a category");
			return;
		}
		if (step === 1) {
			if (title.trim().length < 6) {
				toast("Add a clearer title");
				return;
			}
			if (description.trim().length < 12) {
				toast("Tell buyers a bit more");
				return;
			}
			const amount = Number(price);
			if (!Number.isFinite(amount) || amount <= 0) {
				toast("Enter a price");
				return;
			}
		}
		if (step === 2 && area.trim().length < 2) {
			toast("Add an area");
			return;
		}
		setStep((value) => Math.min(3, value + 1));
	};
	const submit = () => {
		if (!isJob && images.length === 0) {
			toast("Pick at least one photo");
			return;
		}
		const draft = {
			title: title.trim(),
			description: description.trim(),
			price: Number(price),
			kind: resolvedKind,
			negotiable: isJob ? false : negotiable,
			category,
			condition: isJob || category === "property" ? null : condition,
			city,
			area: area.trim(),
			images: isJob ? [] : images.slice(0, 4)
		};
		if (existing) {
			updateListing(existing.id, draft);
			toast("Ad updated");
			navigate({
				to: "/listing/$id",
				params: { id: existing.id }
			});
			return;
		}
		const id = publish(draft);
		toast("Your ad is live");
		window.setTimeout(() => {
			useMarket.getState().receiveInquiry(id);
		}, 1600);
		navigate({
			to: "/listing/$id",
			params: { id }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
				title: existing ? "Edit ad" : "Post an ad",
				onBack: step > 0 ? () => setStep((value) => value - 1) : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 px-4 pt-3",
				children: STEPS.map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1 flex-1 rounded-full", index <= step ? "bg-brand" : "bg-line") }, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "px-4 pt-3 text-xs font-extrabold tracking-wide text-muted uppercase",
				children: [
					"Step ",
					step + 1,
					" · ",
					STEPS[step]
				]
			}),
			step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 px-4 py-4",
				children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setCategory(item.slug);
						setImages([]);
						if (item.slug === "jobs") setKind("job");
						else if (item.slug === "property") setKind("rent");
						else setKind("sale");
						setStep(1);
					},
					className: cn(press, "flex h-24 flex-col items-start justify-between rounded-card border p-3 text-left", category === item.slug ? "border-navy bg-brand-soft" : "border-line bg-surface"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						slug: item.slug,
						className: "size-6 text-navy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-extrabold",
						children: item.label
					})]
				}, item.slug))
			}) : null,
			step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: title,
							onChange: (event) => setTitle(event.target.value),
							className: fieldClass,
							placeholder: "What are you offering?",
							maxLength: 80
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Description",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: description,
							onChange: (event) => setDescription(event.target.value),
							className: cn(fieldClass, "h-32 resize-none py-3"),
							placeholder: "Condition, what's included, when you can meet.",
							maxLength: 600
						})
					}),
					category === "property" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1 rounded-control bg-brand-soft p-1",
						children: ["rent", "sale"].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setKind(item),
							className: cn("h-10 rounded-lg font-extrabold", kind === item ? "bg-surface text-navy" : "text-muted"),
							children: item === "rent" ? "For rent" : "For sale"
						}, item))
					}) : null,
					!isJob && category !== "property" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm font-extrabold",
						children: "Condition"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: CONDITIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCondition(item.id),
							className: cn("h-11 rounded-control border text-sm font-extrabold", condition === item.id ? "border-navy bg-navy text-surface" : "border-line bg-surface"),
							children: item.label
						}, item.id))
					})] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: isJob ? "Monthly pay (₹)" : resolvedKind === "rent" ? "Monthly rent (₹)" : "Price (₹)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "numeric",
							value: price,
							onChange: (event) => setPrice(event.target.value.replace(/[^\d]/g, "")),
							className: fieldClass,
							placeholder: "0"
						})
					}),
					!isJob ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setNegotiable((value) => !value),
						className: "flex h-12 w-full items-center justify-between rounded-control border border-line bg-surface px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-extrabold",
							children: "Price is negotiable"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("relative h-7 w-12 rounded-full", negotiable ? "bg-navy" : "bg-line"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute top-0.5 size-6 rounded-full bg-surface transition-transform", negotiable ? "translate-x-5" : "translate-x-0.5") })
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: next,
						className: cn(press, "h-12 w-full rounded-control bg-navy font-extrabold text-surface"),
						children: "Continue"
					})
				]
			}) : null,
			step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "City",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: city,
								onChange: (event) => setCity(event.target.value),
								className: cn(fieldClass, "appearance-none pr-10"),
								children: CITIES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: name }, name))
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Area",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: area,
							onChange: (event) => setArea(event.target.value),
							className: fieldClass,
							placeholder: "Neighbourhood",
							maxLength: 40
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: next,
						className: cn(press, "h-12 w-full rounded-control bg-navy font-extrabold text-surface"),
						children: "Continue"
					})
				]
			}) : null,
			step === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 px-4 py-4",
				children: [isJob ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-card bg-brand-soft p-4 text-sm font-semibold text-navy",
					children: "Job posts don't need a photo. Publish when the pay and place look right."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-muted",
						children: "Up to four photos. Yours stay on this phone with the ad."
					}),
					images.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2 overflow-x-auto",
						children: images.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative size-20 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src,
								alt: "",
								className: "size-20 rounded-control object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Remove photo",
								onClick: () => setImages((current) => current.filter((item) => item !== src)),
								className: "absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-navy text-surface",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
							})]
						}, src))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: cn(press, "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-control border border-line bg-surface font-extrabold"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-5 text-navy" }),
							"Add from your photos",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/*",
								multiple: true,
								className: "sr-only",
								onChange: (event) => {
									const list = event.target.files;
									event.target.value = "";
									if (!list?.length) return;
									filesToPhotos(Array.from(list), images.length).then(({ photos, skipped }) => {
										if (!photos.length) {
											toast(skipped ? "Four photos is the limit" : "That file isn't a photo");
											return;
										}
										if (skipped) toast("Kept the first four photos");
										setImages((current) => [...current, ...photos].slice(0, 4));
									});
								}
							})
						]
					}),
					library.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold tracking-wide text-muted uppercase",
						children: "Or use a sample"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						children: library.map((src) => {
							const on = images.includes(src);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": on,
								onClick: () => setImages((current) => {
									if (current.includes(src)) return current.filter((item) => item !== src);
									if (current.length >= 4) return current;
									return [...current, src];
								}),
								className: cn("relative aspect-square overflow-hidden rounded-control border-2", on ? "border-navy" : "border-transparent"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src,
									alt: "",
									className: "h-full w-full object-cover"
								}), on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-navy text-surface",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })
								}) : null]
							}, src);
						})
					})] }) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: submit,
					className: cn(press, "h-12 w-full rounded-control bg-brand font-extrabold text-navy"),
					children: existing ? "Save changes" : "Publish ad"
				})]
			}) : null
		]
	});
}
//#endregion
export { SellPage as component };
