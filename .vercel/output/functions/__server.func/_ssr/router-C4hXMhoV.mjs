import { i as __toESM } from "../_runtime.mjs";
import { C as useRouter, S as useNavigate, X as require_react, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, m as useRouterState, p as HeadContent, v as lazyRouteComponent, w as require_jsx_runtime, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as BookOpen, D as Car, M as Armchair, O as Building2, S as CircleUser, a as Shirt, d as Plus, g as Laptop, h as LayoutGrid, j as Bike, k as Briefcase, m as MapPin, n as TriangleAlert, p as MessageCircle, r as Smartphone, t as X, u as Refrigerator, v as House, w as ChevronLeft } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-C4hXMhoV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var ALL_CITY = "All India";
var CITIES = [
	"Mumbai",
	"Delhi",
	"Bengaluru",
	"Hyderabad",
	"Pune",
	"Chennai",
	"Kolkata",
	"Jaipur",
	"Ahmedabad",
	"Lucknow",
	"Kochi",
	"Chandigarh"
];
var CATEGORIES = [
	{
		slug: "mobiles",
		label: "Mobiles"
	},
	{
		slug: "vehicles",
		label: "Vehicles"
	},
	{
		slug: "electronics",
		label: "Electronics"
	},
	{
		slug: "furniture",
		label: "Furniture"
	},
	{
		slug: "fashion",
		label: "Fashion"
	},
	{
		slug: "property",
		label: "Property"
	},
	{
		slug: "appliances",
		label: "Appliances"
	},
	{
		slug: "sports",
		label: "Sports"
	},
	{
		slug: "hobbies",
		label: "Hobbies"
	},
	{
		slug: "jobs",
		label: "Jobs"
	}
];
var CONDITIONS = [
	{
		id: "new",
		label: "New"
	},
	{
		id: "like-new",
		label: "Like new"
	},
	{
		id: "good",
		label: "Good"
	},
	{
		id: "fair",
		label: "Fair"
	}
];
var PHOTO_LIBRARY = {
	mobiles: ["/photos/phone.jpg", "/photos/phone2.jpg"],
	vehicles: [
		"/photos/car.jpg",
		"/photos/car2.jpg",
		"/photos/moto.jpg",
		"/photos/cycle.jpg"
	],
	electronics: [
		"/photos/laptop.jpg",
		"/photos/cans.jpg",
		"/photos/camera.jpg",
		"/photos/tv.jpg",
		"/photos/speaker.jpg"
	],
	furniture: [
		"/photos/sofa.jpg",
		"/photos/dine.jpg",
		"/photos/bed.jpg"
	],
	fashion: [
		"/photos/sneakers.jpg",
		"/photos/jacket.jpg",
		"/photos/watch.jpg"
	],
	property: ["/photos/flat.jpg", "/photos/table.jpg"],
	appliances: ["/photos/fridge.jpg", "/photos/washer.jpg"],
	sports: ["/photos/cycle.jpg"],
	hobbies: ["/photos/guitar2.jpg", "/photos/books.jpg"],
	jobs: []
};
var DAY = 864e5;
var ANCHOR = Date.UTC(2026, 10, 28, 3, 30, 0);
var ago = (days, hours = 0) => ANCHOR - days * DAY - hours * 36e5;
var SELLERS = {
	s_aisha: {
		id: "s_aisha",
		name: "Aisha Qureshi",
		since: "2021",
		phone: "90000 11021"
	},
	s_imran: {
		id: "s_imran",
		name: "Imran Sheikh",
		since: "2019",
		phone: "90000 11044"
	},
	s_neha: {
		id: "s_neha",
		name: "Neha Kulkarni",
		since: "2022",
		phone: "90000 11058"
	},
	s_vikram: {
		id: "s_vikram",
		name: "Vikram Shah",
		since: "2018",
		phone: "90000 22013"
	},
	s_rohan: {
		id: "s_rohan",
		name: "Rohan Mehta",
		since: "2019",
		phone: "90000 33027"
	},
	s_meera: {
		id: "s_meera",
		name: "Meera Iyer",
		since: "2022",
		phone: "90000 44016"
	},
	s_farhan: {
		id: "s_farhan",
		name: "Farhan Ali",
		since: "2020",
		phone: "90000 55031"
	},
	s_ananya: {
		id: "s_ananya",
		name: "Ananya Rao",
		since: "2021",
		phone: "90000 66042"
	},
	s_leela: {
		id: "s_leela",
		name: "Leela Nair",
		since: "2017",
		phone: "90000 77018"
	},
	s_kabir: {
		id: "s_kabir",
		name: "Kabir Das",
		since: "2023",
		phone: "90000 88009"
	},
	s_neel: {
		id: "s_neel",
		name: "Neel Joshi",
		since: "2020",
		phone: "90000 99014"
	},
	s_tara: {
		id: "s_tara",
		name: "Tara Kapoor",
		since: "2024",
		phone: "90000 12120"
	},
	s_dev: {
		id: "s_dev",
		name: "Dev Menon",
		since: "2018",
		phone: "90000 13131"
	}
};
var DEFAULT_PROFILE = {
	name: "Riya Sen",
	phone: "90000 10001",
	city: "Mumbai",
	area: "Bandra West"
};
var SEED_LISTINGS = [
	{
		id: "ad_phone",
		title: "Graphite smartphone, 128 GB, unlocked",
		price: 18499,
		kind: "sale",
		negotiable: true,
		category: "mobiles",
		condition: "good",
		description: "Daily phone for two years. Battery still gets through a full day, screen has no cracks, and the charger is included. Unlocked for any SIM. Happy to meet in Bandra.",
		city: "Mumbai",
		area: "Bandra West",
		images: ["/photos/phone.jpg"],
		sellerId: "s_aisha",
		createdAt: ago(0, 3),
		status: "active",
		views: 146
	},
	{
		id: "ad_phone2",
		title: "Dual-SIM phone, 128 GB, box included",
		price: 12490,
		kind: "sale",
		negotiable: true,
		category: "mobiles",
		condition: "like-new",
		description: "Used lightly as a backup. Dual SIM, fingerprint reader, and the original box. No scratches on the glass. Can meet at a Saket café.",
		city: "Delhi",
		area: "Saket",
		images: ["/photos/phone2.jpg"],
		sellerId: "s_vikram",
		createdAt: ago(1, 2),
		status: "active",
		views: 98
	},
	{
		id: "ad_car",
		title: "Dark sedan, 2017, single owner",
		price: 485e3,
		kind: "sale",
		negotiable: true,
		category: "vehicles",
		condition: "good",
		description: "One owner, full service history, and new tyres last monsoon. Air conditioning is cold. Test drive around Kothrud on weekends.",
		city: "Pune",
		area: "Kothrud",
		images: ["/photos/car.jpg"],
		sellerId: "s_rohan",
		createdAt: ago(1, 6),
		status: "active",
		views: 312
	},
	{
		id: "ad_suv",
		title: "White SUV, 2020, service history",
		price: 1125e3,
		kind: "sale",
		negotiable: true,
		category: "vehicles",
		condition: "good",
		description: "Family SUV, always garaged. Service done on time, second key included. Serious buyers can see it in Gachibowli this week.",
		city: "Hyderabad",
		area: "Gachibowli",
		images: ["/photos/car2.jpg"],
		sellerId: "s_farhan",
		createdAt: ago(3),
		status: "active",
		views: 540
	},
	{
		id: "ad_moto",
		title: "Roadster motorcycle, garage kept",
		price: 168e3,
		kind: "sale",
		negotiable: false,
		category: "vehicles",
		condition: "like-new",
		description: "Weekend bike, not a daily commuter. Chain, oil, and brake pads done last month. Helmet and cover go with it. Price is firm.",
		city: "Jaipur",
		area: "C-Scheme",
		images: ["/photos/moto.jpg"],
		sellerId: "s_kabir",
		createdAt: ago(2, 4),
		status: "active",
		views: 221
	},
	{
		id: "ad_laptop",
		title: "14-inch laptop, 16 GB memory",
		price: 42900,
		kind: "sale",
		negotiable: true,
		category: "electronics",
		condition: "good",
		description: "Smooth for writing, browsing, and light photo edits. 16 GB memory, 512 GB storage, battery about six hours. Charger included.",
		city: "Bengaluru",
		area: "Indiranagar",
		images: ["/photos/laptop.jpg"],
		sellerId: "s_meera",
		createdAt: ago(0, 8),
		status: "active",
		views: 188
	},
	{
		id: "ad_cans",
		title: "Over-ear headphones, lightly used",
		price: 5499,
		kind: "sale",
		negotiable: true,
		category: "electronics",
		condition: "like-new",
		description: "Cushions are clean, cable has no breaks, and the case is included. Used at a desk, not for commuting. Meet in Hauz Khas.",
		city: "Delhi",
		area: "Hauz Khas",
		images: ["/photos/cans.jpg"],
		sellerId: "s_vikram",
		createdAt: ago(4),
		status: "active",
		views: 76
	},
	{
		id: "ad_camera",
		title: "Mirrorless camera with kit lens",
		price: 38500,
		kind: "sale",
		negotiable: true,
		category: "electronics",
		condition: "good",
		description: "Body plus the kit zoom. Shutter count is modest, sensor is clean, and both batteries hold a charge. Strap and bag included.",
		city: "Mumbai",
		area: "Andheri West",
		images: ["/photos/camera.jpg"],
		sellerId: "s_aisha",
		createdAt: ago(2),
		status: "active",
		views: 134
	},
	{
		id: "ad_tv",
		title: "43-inch television, wall mount extra",
		price: 18999,
		kind: "sale",
		negotiable: true,
		category: "electronics",
		condition: "good",
		description: "Clear picture, remote works, and there are no dead pixels. Buyer collects from Velachery. Wall mount can go for a little more.",
		city: "Chennai",
		area: "Velachery",
		images: ["/photos/tv.jpg"],
		sellerId: "s_ananya",
		createdAt: ago(5),
		status: "active",
		views: 203
	},
	{
		id: "ad_speaker",
		title: "Portable speaker, room-filling sound",
		price: 2499,
		kind: "sale",
		negotiable: false,
		category: "electronics",
		condition: "new",
		description: "Opened once to test. Battery, cable, and box are all here. Too similar to a speaker I already own. Price is firm.",
		city: "Mumbai",
		area: "Powai",
		images: ["/photos/speaker.jpg"],
		sellerId: "s_aisha",
		createdAt: ago(0, 1),
		status: "active",
		views: 41
	},
	{
		id: "ad_sofa",
		title: "Three-seat sofa, deep green",
		price: 14500,
		kind: "sale",
		negotiable: true,
		category: "furniture",
		condition: "good",
		description: "Solid frame, no tears, and the colour is still even. It fit a 3-seater living room. You will need a small tempo from Andheri East.",
		city: "Mumbai",
		area: "Andheri East",
		images: ["/photos/sofa.jpg"],
		sellerId: "s_imran",
		createdAt: ago(1),
		status: "active",
		views: 167
	},
	{
		id: "ad_table",
		title: "Oak dining table for four",
		price: 22e3,
		kind: "sale",
		negotiable: true,
		category: "furniture",
		condition: "like-new",
		description: "Table and four chairs. A few faint marks on the top, nothing deep. Smoke-free home. Pickup from Jayanagar only.",
		city: "Bengaluru",
		area: "Jayanagar",
		images: ["/photos/dine.jpg"],
		sellerId: "s_meera",
		createdAt: ago(6),
		status: "active",
		views: 119
	},
	{
		id: "ad_bed",
		title: "Queen bed with upholstered headboard",
		price: 16e3,
		kind: "sale",
		negotiable: true,
		category: "furniture",
		condition: "good",
		description: "Queen frame and tall headboard. Mattress is not included. Easy to dismantle. Available any evening in Salt Lake.",
		city: "Kolkata",
		area: "Salt Lake",
		images: ["/photos/bed.jpg"],
		sellerId: "s_leela",
		createdAt: ago(3, 5),
		status: "active",
		views: 88
	},
	{
		id: "ad_shoes",
		title: "Court sneakers, size 9, worn twice",
		price: 3200,
		kind: "sale",
		negotiable: true,
		category: "fashion",
		condition: "like-new",
		description: "UK 9, worn for two walks. Soles are clean and the box is gone. Meet at a Koramangala metro exit.",
		city: "Bengaluru",
		area: "Koramangala",
		images: ["/photos/sneakers.jpg"],
		sellerId: "s_meera",
		createdAt: ago(2, 7),
		status: "active",
		views: 64
	},
	{
		id: "ad_jacket",
		title: "Leather jacket, medium",
		price: 4500,
		kind: "sale",
		negotiable: true,
		category: "fashion",
		condition: "good",
		description: "Real leather, medium, fits a 38–40 chest. Lining is intact. A little natural creasing, no tears. Greater Kailash pickup.",
		city: "Delhi",
		area: "Greater Kailash",
		images: ["/photos/jacket.jpg"],
		sellerId: "s_vikram",
		createdAt: ago(8),
		status: "active",
		views: 91
	},
	{
		id: "ad_watch",
		title: "Steel wristwatch, simple dial",
		price: 2800,
		kind: "sale",
		negotiable: true,
		category: "fashion",
		condition: "good",
		description: "Keeps time, new battery fitted last week, and the links can be removed. No box. Meet in Gomti Nagar.",
		city: "Lucknow",
		area: "Gomti Nagar",
		images: ["/photos/watch.jpg"],
		sellerId: "s_tara",
		createdAt: ago(4, 3),
		status: "active",
		views: 37
	},
	{
		id: "ad_flat",
		title: "Furnished 2 BHK for rent, east facing",
		price: 32e3,
		kind: "rent",
		negotiable: true,
		category: "property",
		condition: null,
		description: "Two bedrooms, one reserved parking slot, and a bright hall. Wardrobes and a modular kitchen stay. Families preferred. Available from the 1st.",
		city: "Chennai",
		area: "Adyar",
		images: ["/photos/flat.jpg", "/photos/table.jpg"],
		sellerId: "s_ananya",
		createdAt: ago(1, 1),
		status: "active",
		views: 406
	},
	{
		id: "ad_fridge",
		title: "Double-door fridge, still cooling well",
		price: 11e3,
		kind: "sale",
		negotiable: true,
		category: "appliances",
		condition: "fair",
		description: "About six years old. Cools evenly, door seals are fine, and the shelves are all there. A couple of scuffs on the side. Buyer arranges the move.",
		city: "Kolkata",
		area: "Ballygunge",
		images: ["/photos/fridge.jpg"],
		sellerId: "s_leela",
		createdAt: ago(7),
		status: "active",
		views: 155
	},
	{
		id: "ad_washer",
		title: "Washer and dryer pair, front load",
		price: 24e3,
		kind: "sale",
		negotiable: true,
		category: "appliances",
		condition: "good",
		description: "Stacked washer and dryer, both working. Moving abroad next month so they have to go. See them running in Satellite.",
		city: "Ahmedabad",
		area: "Satellite",
		images: ["/photos/washer.jpg"],
		sellerId: "s_neel",
		createdAt: ago(2, 2),
		status: "active",
		views: 129
	},
	{
		id: "ad_cycle",
		title: "City bicycle, 21 speed",
		price: 7800,
		kind: "sale",
		negotiable: true,
		category: "sports",
		condition: "good",
		description: "Aluminium frame, 21 gears, and new brake pads. A few scratches on the fork. Helmet not included. Navrangpura pickup.",
		city: "Ahmedabad",
		area: "Navrangpura",
		images: ["/photos/cycle.jpg"],
		sellerId: "s_neel",
		createdAt: ago(9),
		status: "active",
		views: 72
	},
	{
		id: "ad_guitar",
		title: "Acoustic guitar with soft case",
		price: 6500,
		kind: "sale",
		negotiable: true,
		category: "hobbies",
		condition: "good",
		description: "Plays cleanly, no cracks, strings changed recently. Soft case and a spare set of strings. Beginner-friendly. Deccan meetup.",
		city: "Pune",
		area: "Deccan",
		images: ["/photos/guitar2.jpg"],
		sellerId: "s_rohan",
		createdAt: ago(3, 2),
		status: "active",
		views: 83
	},
	{
		id: "ad_books",
		title: "Shelf lot, 24 paperbacks",
		price: 900,
		kind: "sale",
		negotiable: false,
		category: "hobbies",
		condition: "good",
		description: "Novels and a few essays. Pages are clean, a couple of spines are sunned. Selling as one lot only. Panampilly Nagar.",
		city: "Kochi",
		area: "Panampilly Nagar",
		images: ["/photos/books.jpg"],
		sellerId: "s_dev",
		createdAt: ago(11),
		status: "active",
		views: 29
	},
	{
		id: "ad_job1",
		title: "Store associate, weekday evenings",
		price: 18e3,
		kind: "job",
		negotiable: false,
		category: "jobs",
		condition: null,
		description: "Counter and floor help at a Bandra shop. Five evenings a week. Bring an ID when you come to talk. Pay is monthly, in person.",
		city: "Mumbai",
		area: "Bandra West",
		images: [],
		sellerId: "s_neha",
		createdAt: ago(0, 5),
		status: "active",
		views: 210
	},
	{
		id: "ad_job2",
		title: "Delivery partner, own two-wheeler",
		price: 22e3,
		kind: "job",
		negotiable: false,
		category: "jobs",
		condition: null,
		description: "Local drops inside Dwarka. You need a working two-wheeler, a licence, and a phone. Fuel is extra. Weekly payout.",
		city: "Delhi",
		area: "Dwarka",
		images: [],
		sellerId: "s_vikram",
		createdAt: ago(2, 9),
		status: "active",
		views: 268
	}
];
var SEED_THREADS = [
	{
		id: "th_phone",
		listingId: "ad_phone",
		sellerId: "s_aisha",
		unread: 1,
		messages: [{
			id: "m1",
			from: "me",
			text: "Is the graphite phone still available?",
			at: ago(0, 5)
		}, {
			id: "m2",
			from: "them",
			text: "Yes. Battery health is fine and I can meet in Bandra this evening.",
			at: ago(0, 4)
		}]
	},
	{
		id: "th_car",
		listingId: "ad_car",
		sellerId: "s_rohan",
		unread: 0,
		messages: [{
			id: "m3",
			from: "me",
			text: "Can I test drive the sedan on Sunday?",
			at: ago(1, 8)
		}, {
			id: "m4",
			from: "them",
			text: "Sunday morning works. I'll be in Kothrud from 10.",
			at: ago(1, 7)
		}]
	},
	{
		id: "th_sofa",
		listingId: "ad_sofa",
		sellerId: "s_imran",
		unread: 0,
		messages: [{
			id: "m5",
			from: "me",
			text: "Would you take ₹12,000 for the sofa if I collect it tomorrow?",
			at: ago(1, 3)
		}, {
			id: "m6",
			from: "them",
			text: "₹13,500 if you can pick it up from Andheri East.",
			at: ago(1, 2)
		}]
	}
];
function categoryLabel(slug) {
	return CATEGORIES.find((c) => c.slug === slug)?.label ?? "Category";
}
function conditionLabel(id) {
	if (!id) return "";
	return CONDITIONS.find((c) => c.id === id)?.label ?? id;
}
function formatInr(amount) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(amount);
}
function formatPrice(listing) {
	const base = formatInr(listing.price);
	if (listing.kind === "rent" || listing.kind === "job") return `${base}/mo`;
	return base;
}
function postedAgo(ts) {
	const days = Math.floor((Date.now() - ts) / DAY);
	if (days <= 0) return "Today";
	if (days === 1) return "Yesterday";
	if (days < 14) return `${days}d ago`;
	return `${Math.floor(days / 7)}w ago`;
}
function clockTime(ts) {
	return new Intl.DateTimeFormat("en-IN", {
		hour: "numeric",
		minute: "2-digit"
	}).format(ts);
}
function queryListings(listings, query) {
	const text = query.q?.trim().toLowerCase() ?? "";
	const status = query.status ?? "active";
	const filtered = listings.filter((listing) => {
		if (status !== "any" && listing.status !== status) return false;
		if (query.sellerId && listing.sellerId !== query.sellerId) return false;
		if (query.ids && !query.ids.includes(listing.id)) return false;
		if (query.category && listing.category !== query.category) return false;
		if (query.city && query.city !== "All India" && listing.city !== query.city) return false;
		if (query.condition && listing.condition !== query.condition) return false;
		if (query.min != null && listing.price < query.min) return false;
		if (query.max != null && listing.price > query.max) return false;
		if (text) {
			if (!`${listing.title} ${listing.description} ${listing.area} ${listing.city} ${categoryLabel(listing.category)}`.toLowerCase().includes(text)) return false;
		}
		return true;
	});
	const sort = query.sort ?? "new";
	return filtered.sort((a, b) => {
		if (sort === "low") return a.price - b.price;
		if (sort === "high") return b.price - a.price;
		return b.createdAt - a.createdAt;
	});
}
function sellerFor(id, profile) {
	if (id === "me") return {
		id: "me",
		name: profile.name || "You",
		since: "2026",
		phone: profile.phone
	};
	return SELLERS[id] ?? {
		id,
		name: "Seller",
		since: "2024",
		phone: ""
	};
}
function replyFor(text, listing) {
	const t = text.toLowerCase();
	if (t.includes("available") || t.includes("still")) return "Yes, it's still available.";
	if (t.includes("offer") || t.includes("price") || t.includes("last") || t.includes("₹") || t.includes("rs")) return listing.negotiable ? "I can be a little flexible if you can pick it up soon." : "The price is firm, but you're welcome to come see it.";
	if (t.includes("meet") || t.includes("where") || t.includes("visit") || t.includes("come") || t.includes("drive")) return `I'm around ${listing.area}. Evenings after 6 work best.`;
	if (t.includes("photo") || t.includes("picture") || t.includes("pic")) return "The photos on the ad are current. I can show details when we meet.";
	if (listing.kind === "job") return "Thanks for writing. Come by with an ID and we can talk through the shift.";
	return "Thanks for the message. The ad is still up — tell me when you'd like to see it.";
}
var BUYER_NAMES = [
	"Arjun Patel",
	"Sana Khan",
	"Rahul Verma",
	"Priya Nair",
	"Karan Gill",
	"Ishita Bose"
];
function inquiryFor(listing) {
	if (listing.kind === "job") return `Hi, I'm interested in the ${listing.title} role. Can I come by ${listing.area} tomorrow?`;
	if (listing.kind === "rent") return `Is the place in ${listing.area} still open? We can visit this week.`;
	return `Hi, is ${listing.title} still available? I can pick it up from ${listing.area}.`;
}
function buyerFollowUp(text, listing) {
	const t = text.toLowerCase();
	if (t.includes("sold") || t.includes("gone") || t.startsWith("no")) return "Thanks for letting me know. I'll keep looking.";
	if (t.includes("firm") || t.includes("₹") || t.includes("rs") || /\d/.test(text)) return listing.negotiable ? "If I can collect it today, would you meet in the middle?" : "Understood. I can still come and see it.";
	if (t.includes("evening") || t.includes("today") || t.includes("tomorrow") || t.includes("meet")) return `Evening works. I'll be in ${listing.area}.`;
	return `Thanks. Is this evening alright for a look in ${listing.area}?`;
}
var fresh = () => ({
	listings: SEED_LISTINGS,
	threads: SEED_THREADS,
	saved: [],
	reported: [],
	city: "Mumbai",
	profile: DEFAULT_PROFILE,
	recent: [],
	locationOpen: false
});
var useMarket = create()(persist((set, get) => ({
	...fresh(),
	setCity: (city) => set({ city }),
	setLocationOpen: (locationOpen) => set({ locationOpen }),
	toggleSaved: (id) => set((state) => ({ saved: state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [id, ...state.saved] })),
	report: (id) => set((state) => ({ reported: state.reported.includes(id) ? state.reported : [...state.reported, id] })),
	publish: (draft) => {
		const id = `ad_${Date.now().toString(36)}`;
		const listing = {
			...draft,
			id,
			sellerId: "me",
			createdAt: Date.now(),
			status: "active",
			views: 0
		};
		set((state) => ({ listings: [listing, ...state.listings] }));
		return id;
	},
	updateListing: (id, patch) => set((state) => ({ listings: state.listings.map((listing) => listing.id === id ? {
		...listing,
		...patch
	} : listing) })),
	setStatus: (id, status) => set((state) => ({ listings: state.listings.map((listing) => listing.id === id ? {
		...listing,
		status
	} : listing) })),
	removeListing: (id) => set((state) => ({
		listings: state.listings.filter((listing) => listing.id !== id),
		saved: state.saved.filter((item) => item !== id),
		threads: state.threads.filter((thread) => thread.listingId !== id)
	})),
	bump: (id) => set((state) => ({ listings: state.listings.map((listing) => listing.id === id ? {
		...listing,
		createdAt: Date.now()
	} : listing) })),
	bumpViews: (id) => set((state) => ({ listings: state.listings.map((listing) => listing.id === id ? {
		...listing,
		views: listing.views + 1
	} : listing) })),
	ensureThread: (listingId) => {
		const listing = get().listings.find((item) => item.id === listingId);
		if (!listing || listing.sellerId === "me") return null;
		const existing = get().threads.find((thread) => thread.listingId === listingId);
		if (existing) return existing.id;
		const id = `th_${Date.now().toString(36)}`;
		const thread = {
			id,
			listingId,
			sellerId: listing.sellerId,
			messages: [],
			unread: 0
		};
		set((state) => ({ threads: [thread, ...state.threads] }));
		return id;
	},
	receiveInquiry: (listingId) => {
		const listing = get().listings.find((item) => item.id === listingId && item.sellerId === "me");
		if (!listing || listing.status !== "active") return null;
		const existing = get().threads.find((thread) => thread.listingId === listingId && thread.peerName);
		if (existing) return existing.id;
		const taken = new Set(get().threads.map((thread) => thread.peerName).filter(Boolean));
		const peerName = BUYER_NAMES.find((name) => !taken.has(name)) ?? BUYER_NAMES[0];
		const id = `th_${Date.now().toString(36)}`;
		const thread = {
			id,
			listingId,
			sellerId: "me",
			peerName,
			unread: 1,
			messages: [{
				id: `m_${Date.now().toString(36)}b`,
				from: "them",
				text: inquiryFor(listing),
				at: Date.now()
			}]
		};
		set((state) => ({ threads: [thread, ...state.threads] }));
		return id;
	},
	sendMessage: (threadId, text, from) => {
		const body = text.trim();
		if (!body) return;
		const message = {
			id: `m_${Date.now().toString(36)}${from === "them" ? "t" : "m"}`,
			from,
			text: body,
			at: Date.now()
		};
		set((state) => ({ threads: state.threads.map((thread) => thread.id === threadId ? {
			...thread,
			messages: [...thread.messages, message],
			unread: from === "them" ? thread.unread + 1 : 0
		} : thread) }));
	},
	markRead: (threadId) => set((state) => ({ threads: state.threads.map((thread) => thread.id === threadId ? {
		...thread,
		unread: 0
	} : thread) })),
	setProfile: (patch) => set((state) => ({ profile: {
		...state.profile,
		...patch
	} })),
	pushRecent: (q) => {
		const text = q.trim();
		if (text.length < 2) return;
		set((state) => ({ recent: [text, ...state.recent.filter((item) => item.toLowerCase() !== text.toLowerCase())].slice(0, 6) }));
	},
	reset: () => set(fresh())
}), {
	name: "falcon-market-v1",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true,
	partialize: (state) => ({
		listings: state.listings,
		threads: state.threads,
		saved: state.saved,
		reported: state.reported,
		city: state.city,
		profile: state.profile,
		recent: state.recent
	})
}));
function unreadTotal(threads) {
	return threads.reduce((sum, thread) => sum + thread.unread, 0);
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var ICONS = {
	mobiles: Smartphone,
	vehicles: Car,
	electronics: Laptop,
	furniture: Armchair,
	fashion: Shirt,
	property: Building2,
	appliances: Refrigerator,
	sports: Bike,
	hobbies: BookOpen,
	jobs: Briefcase
};
function CategoryIcon({ slug, className }) {
	const Icon = ICONS[slug] ?? Smartphone;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className,
		strokeWidth: 1.75,
		"aria-hidden": "true"
	});
}
function PriceTag({ listing, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("tabular-nums font-extrabold tracking-tight", className),
		children: formatPrice(listing)
	});
}
function BackButton({ onBack, light = false }) {
	const router = useRouter();
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": "Back",
		onClick: () => {
			if (onBack) {
				onBack();
				return;
			}
			if (router.history.canGoBack()) router.history.back();
			else navigate({ to: "/" });
		},
		className: cn("grid size-11 place-items-center rounded-full transition-transform duration-150 ease-out active:scale-[0.96]", light ? "bg-surface text-ink shadow-sheet" : "text-ink"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-6" })
	});
}
function ScreenHeader({ title, onBack, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-20 flex h-14 items-center gap-1 border-b border-line bg-paper/95 px-1 backdrop-blur-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { onBack }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "min-w-0 flex-1 truncate text-base font-extrabold",
				children: title
			}),
			right
		]
	});
}
function EmptyState({ icon, title, body, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-xs flex-col items-center px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid size-16 place-items-center rounded-full bg-brand-soft text-navy",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 text-lg font-extrabold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: body
			}),
			action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5",
				children: action
			}) : null
		]
	});
}
function Avatar({ name }) {
	const letter = name.trim().charAt(0).toUpperCase() || "F";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-extrabold text-surface",
		children: letter
	});
}
var press = "transition-transform duration-150 ease-out active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50";
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-sm font-extrabold",
			children: label
		}), children]
	});
}
var fieldClass = "h-12 w-full rounded-control border border-line bg-surface px-3 text-base font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted focus:border-navy";
function TextLink({ to, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: cn(press, "inline-flex h-12 items-center justify-center rounded-control bg-navy px-5 text-base font-extrabold text-surface", className),
		children
	});
}
function hideNav(pathname) {
	return pathname.startsWith("/listing") || pathname === "/sell" || pathname.startsWith("/search") || /^\/chats\/.+/.test(pathname);
}
function AppShell({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const scroller = (0, import_react.useRef)(null);
	const city = useMarket((state) => state.city);
	const threads = useMarket((state) => state.threads);
	const listings = useMarket((state) => state.listings);
	const locationOpen = useMarket((state) => state.locationOpen);
	const setLocationOpen = useMarket((state) => state.setLocationOpen);
	const setCity = useMarket((state) => state.setCity);
	const unread = unreadTotal(threads);
	const live = listings.filter((listing) => listing.status === "active").length;
	const navHidden = hideNav(pathname);
	(0, import_react.useEffect)(() => {
		useMarket.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!("serviceWorker" in navigator)) return;
		navigator.serviceWorker.register("/sw.js").catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		scroller.current?.scrollTo(0, 0);
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh w-full justify-center bg-desk text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden min-w-0 flex-col justify-center px-10 md:flex md:w-[22rem]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/falcon-logo.png",
						alt: "Falcon",
						className: "w-56 rounded-card bg-surface"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-6 text-3xl font-extrabold text-navy",
						children: "Buy and sell nearby."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-base text-muted",
						children: "Post what you are done with, find what is close, and talk to the seller before you meet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-6 space-y-3 text-sm font-bold",
						children: [
							"Browse what is around you",
							"Message before you commit",
							"Mark it sold when it is gone"
						].map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-navy",
								children: index + 1
							}), step]
						}, step))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-sm font-extrabold text-navy tabular-nums",
						children: [live, " live ads on the board"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex h-dvh w-full min-w-0 max-w-phone flex-col bg-paper md:border-x md:border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: scroller,
						className: cn("min-h-0 flex-1 overflow-y-auto", navHidden ? "" : "pb-8"),
						children
					}),
					navHidden ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
						pathname,
						unread
					}),
					locationOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 z-40 flex flex-col bg-paper",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-14 items-center gap-2 border-b border-line px-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close",
								onClick: () => setLocationOpen(false),
								className: cn(press, "grid size-11 place-items-center rounded-full"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold",
								children: "Choose a city"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-h-0 flex-1 overflow-y-auto p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CityButton, {
									label: ALL_CITY,
									active: city === ALL_CITY,
									onClick: () => {
										setCity(ALL_CITY);
										setLocationOpen(false);
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 mb-2 px-1 text-xs font-extrabold tracking-wide text-muted uppercase",
									children: "Cities"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1",
									children: CITIES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CityButton, {
										label: name,
										active: city === name,
										onClick: () => {
											setCity(name);
											setLocationOpen(false);
										}
									}, name))
								})
							]
						})]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "top-center" })
		]
	});
}
function CityButton({ label, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn(press, "flex h-12 w-full items-center gap-3 rounded-control px-3 text-left text-base font-bold", active ? "bg-brand-soft text-navy" : "bg-surface text-ink"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 shrink-0" }), label]
	});
}
function BottomNav({ pathname, unread }) {
	const items = [
		{
			to: "/",
			label: "Home",
			icon: House,
			on: pathname === "/" || pathname.startsWith("/category")
		},
		{
			to: "/chats",
			label: "Chats",
			icon: MessageCircle,
			on: pathname.startsWith("/chats"),
			badge: unread
		},
		{
			to: "/ads",
			label: "My Ads",
			icon: LayoutGrid,
			on: pathname.startsWith("/ads")
		},
		{
			to: "/account",
			label: "Account",
			icon: CircleUser,
			on: pathname.startsWith("/account") || pathname.startsWith("/saved")
		}
	];
	const left = items.slice(0, 2);
	const right = items.slice(2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "safe-bottom grid grid-cols-5 border-t border-line bg-surface px-1 pt-1",
		"aria-label": "Primary",
		children: [
			left.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavTab, {
				to: item.to,
				label: item.label,
				icon: item.icon,
				on: item.on,
				badge: "badge" in item ? item.badge : 0
			}, item.to)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/sell",
				search: { edit: "" },
				className: cn(press, "flex flex-col items-center gap-0.5 pb-1 text-xs font-extrabold text-muted"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "-mt-4 grid size-14 place-items-center rounded-full bg-brand text-navy shadow-sheet",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
						className: "size-7",
						strokeWidth: 2.25
					})
				}), "Sell"]
			}),
			right.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavTab, {
				to: item.to,
				label: item.label,
				icon: item.icon,
				on: item.on
			}, item.to))
		]
	});
}
function NavTab({ to, label, icon: Icon, on, badge = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		"aria-current": on ? "page" : void 0,
		className: cn(press, "flex flex-col items-center gap-0.5 pb-1 text-xs font-extrabold", on ? "text-navy" : "text-muted"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "relative grid size-8 place-items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "size-5",
				strokeWidth: on ? 2.25 : 1.75
			}), badge > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-xs font-extrabold text-surface",
				children: badge
			}) : null]
		}), label]
	});
}
var styles_default = "/assets/styles-Bhi0laB1.css";
var APP_NAME = "Falcon";
var Route$12 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Falcon — buy and sell nearby. Mobiles, vehicles, homes, jobs, and everything in between."
			},
			{
				name: "theme-color",
				content: "#00B8D0"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/icons/icon-192.png"
			},
			{
				rel: "preload",
				href: "/__grok/manifest.webmanifest",
				as: "fetch"
			},
			{
				rel: "preload",
				href: "/__grok/icon-180.png",
				as: "image"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$11 = () => import("./routes-D-XRKmxe.mjs");
var Route$11 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./account-3eUnK09P.mjs");
var Route$10 = createFileRoute("/account")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./ads-BxnrVxNC.mjs");
var Route$9 = createFileRoute("/ads")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./chats-B0HlJrp0.mjs");
var Route$8 = createFileRoute("/chats")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./saved-Y3mXyxoZ.mjs");
var Route$7 = createFileRoute("/saved")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./search-yi9Dx86p.mjs");
var Route$6 = createFileRoute("/search")({
	validateSearch: (search) => ({
		q: typeof search.q === "string" ? search.q : "",
		cat: typeof search.cat === "string" ? search.cat : "",
		sort: search.sort === "low" || search.sort === "high" ? search.sort : "new",
		cond: typeof search.cond === "string" ? search.cond : "",
		min: typeof search.min === "string" ? search.min : "",
		max: typeof search.max === "string" ? search.max : "",
		scope: search.scope === "all" ? "all" : "city"
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./sell-AhC91idS.mjs");
var Route$5 = createFileRoute("/sell")({
	validateSearch: (search) => ({ edit: typeof search.edit === "string" ? search.edit : "" }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./category._slug-oYCGLeRe.mjs");
var Route$4 = createFileRoute("/category/$slug")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./chats.index-Crxvhzvj.mjs");
var Route$3 = createFileRoute("/chats/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./chats._id-UUeuJhnd.mjs");
var Route$2 = createFileRoute("/chats/$id")({
	validateSearch: (search) => ({ draft: typeof search.draft === "string" ? search.draft : "" }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./listing._id-gWfMcrkq.mjs");
var Route$1 = createFileRoute("/listing/$id")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./seller._id-COaR0jXP.mjs");
var Route = createFileRoute("/seller/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$12
});
var AccountRoute = Route$10.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$12
});
var AdsRoute = Route$9.update({
	id: "/ads",
	path: "/ads",
	getParentRoute: () => Route$12
});
var ChatsRoute = Route$8.update({
	id: "/chats",
	path: "/chats",
	getParentRoute: () => Route$12
});
var SavedRoute = Route$7.update({
	id: "/saved",
	path: "/saved",
	getParentRoute: () => Route$12
});
var SearchRoute = Route$6.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$12
});
var SellRoute = Route$5.update({
	id: "/sell",
	path: "/sell",
	getParentRoute: () => Route$12
});
var CategorySlugRoute = Route$4.update({
	id: "/category/$slug",
	path: "/category/$slug",
	getParentRoute: () => Route$12
});
var ChatsIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => ChatsRoute
});
var ChatsIdRoute = Route$2.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => ChatsRoute
});
var ListingIdRoute = Route$1.update({
	id: "/listing/$id",
	path: "/listing/$id",
	getParentRoute: () => Route$12
});
var SellerIdRoute = Route.update({
	id: "/seller/$id",
	path: "/seller/$id",
	getParentRoute: () => Route$12
});
var ChatsRouteChildren = {
	ChatsIdRoute,
	ChatsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AccountRoute,
	AdsRoute,
	ChatsRoute: ChatsRoute._addFileChildren(ChatsRouteChildren),
	SavedRoute,
	SearchRoute,
	SellRoute,
	CategorySlugRoute,
	ListingIdRoute,
	SellerIdRoute
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { formatPrice as A, CONDITIONS as C, clockTime as D, categoryLabel as E, queryListings as M, replyFor as N, conditionLabel as O, sellerFor as P, CITIES as S, buyerFollowUp as T, press as _, Route$4 as a, ALL_CITY as b, Avatar as c, EmptyState as d, Field as f, fieldClass as g, TextLink as h, Route$2 as i, postedAgo as j, formatInr as k, BackButton as l, ScreenHeader as m, Route as n, Route$5 as o, PriceTag as p, Route$1 as r, Route$6 as s, router_exports as t, CategoryIcon as u, cn as v, PHOTO_LIBRARY as w, CATEGORIES as x, useMarket as y };
