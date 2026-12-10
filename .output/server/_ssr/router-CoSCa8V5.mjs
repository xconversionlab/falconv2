import { o as __toESM } from "../_runtime.mjs";
import { c as __exportAll } from "./ssr.mjs";
import { C as require_jsx_runtime, S as useRouter, Yt as require_react, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useNavigate, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Plus, D as MessageCircle, J as CircleUser, L as House, N as Laptop, Q as ChevronLeft, a as TriangleAlert, c as Smartphone, d as ShoppingBag, f as Shirt, k as MapPin, lt as BookOpen, mt as Armchair, ot as Building2, st as Briefcase, t as X, tt as Car, ut as Bike, x as Refrigerator } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-CoSCa8V5.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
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
var MEDIA = {
	estateModernVilla: "/assets/estate_modern_villa_1796890162539-B8RBg6ko.jpg",
	estateCommercialTower: "/assets/estate_commercial_tower_1796890162598-CNQS76dQ.jpg",
	estateLandPlot: "/assets/estate_land_plot_1796890164026-Bg8Otccs.jpg",
	agencyInspection: "/assets/falcon_agency_inspection_1796890164048-bN8a8jte.jpg"
};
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
var ANCHOR = Date.UTC(2026, 11, 8, 9, 30, 0);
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
		views: 146,
		featured: true,
		verifiedByAgency: true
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
		views: 312,
		verifiedByAgency: true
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
		views: 540,
		featured: true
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
		views: 188,
		featured: true,
		verifiedByAgency: true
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
		views: 134,
		verifiedByAgency: true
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
var SYNONYMS = {
	phone: [
		"smartphone",
		"mobile",
		"mobiles",
		"sim"
	],
	mobile: [
		"smartphone",
		"phone",
		"mobiles"
	],
	bike: [
		"motorcycle",
		"bicycle",
		"cycle"
	],
	mac: ["laptop", "computer"],
	laptop: [
		"memory",
		"electronics",
		"computer"
	],
	house: [
		"flat",
		"bhk",
		"villa",
		"property",
		"apartment"
	],
	flat: [
		"bhk",
		"apartment",
		"property",
		"rent"
	],
	couch: ["sofa", "furniture"],
	audio: ["speaker", "headphones"]
};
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
function formatCompactInr(amount) {
	if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(2).replace(/\.00$/, "")} Cr`;
	if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(2).replace(/\.00$/, "")} L`;
	return formatInr(amount);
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
	const tokens = text ? text.split(/\s+/).filter(Boolean) : [];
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
		if (query.verifiedOnly && !listing.verifiedByAgency) return false;
		if (query.featuredOnly && !listing.featured) return false;
		if (query.negotiableOnly && !listing.negotiable) return false;
		if (tokens.length > 0) {
			const hay = `${listing.title} ${listing.description} ${listing.area} ${listing.city} ${categoryLabel(listing.category)}`.toLowerCase();
			if (!tokens.every((tok) => {
				if (hay.includes(tok)) return true;
				const syns = SYNONYMS[tok];
				return syns ? syns.some((s) => hay.includes(s)) : false;
			})) return false;
		}
		return true;
	});
	const sort = query.sort ?? "new";
	return filtered.sort((a, b) => {
		if (sort === "low") return a.price - b.price;
		if (sort === "high") return b.price - a.price;
		if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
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
var BROKERS = {
	b_aravind: {
		id: "b_aravind",
		name: "Aravind Deshmukh",
		agencyName: "Skyline & Co. Realty",
		city: "Mumbai",
		since: "2018",
		rating: 4.9,
		closedDeals: 84,
		phone: "+91 98201 44100",
		reraReg: "A51800024912",
		verified: true,
		bio: "Specializes in South & West Mumbai sea-facing residences and verified RERA inventory."
	},
	b_kavya: {
		id: "b_kavya",
		name: "Kavya Subramanian",
		agencyName: "Meridian Commercial Partners",
		city: "Bengaluru",
		since: "2020",
		rating: 4.8,
		closedDeals: 52,
		phone: "+91 98450 31880",
		reraReg: "PRM/KA/RERA/1251/446",
		verified: true,
		bio: "Grade-A commercial offices, co-working floors, and long-term corporate leases across Bengaluru."
	},
	b_siddharth: {
		id: "b_siddharth",
		name: "Siddharth Kulkarni",
		agencyName: "Deccan Land Advisory",
		city: "Pune",
		since: "2017",
		rating: 4.7,
		closedDeals: 67,
		phone: "+91 97650 88219",
		reraReg: "A52100018304",
		verified: true,
		bio: "Clear-title NA plots, gated hillside estates, and peri-urban land parcels around Pune & Lonavala."
	},
	b_nisha: {
		id: "b_nisha",
		name: "Nisha Malhotra",
		agencyName: "Capital Crest Homes",
		city: "Delhi",
		since: "2021",
		rating: 4.9,
		closedDeals: 41,
		phone: "+91 98110 73290",
		reraReg: "DLRERA2021A0049",
		verified: true,
		bio: "South Delhi builder floors, diplomatic enclave rentals, and retail corner storefronts."
	}
};
var SEED_PROPERTIES = [
	{
		id: "prop_bandra_sky",
		title: "Skyline Terrace Residence, 3 BHK Sea-View",
		type: "residential",
		intent: "buy",
		price: 425e5,
		areaSqFt: 2150,
		bedrooms: 3,
		bathrooms: 3,
		furnishing: "semi-furnished",
		city: "Mumbai",
		locality: "Pali Hill, Bandra West",
		mapX: 24,
		mapY: 58,
		reraId: "P51800048112",
		verified: true,
		featured: true,
		brokerId: "b_aravind",
		images: [MEDIA.estateModernVilla, "/photos/flat.jpg"],
		amenities: [
			"Private deck",
			"2 covered parking",
			"EV charging",
			"24x7 concierge"
		],
		description: "Corner 3 BHK residence with wrap-around limestone terrace, floor-to-ceiling glazing, and unobstructed Arabian Sea horizon views. Ready for immediate possession.",
		createdAt: ago(0, 4),
		status: "available"
	},
	{
		id: "prop_indiranagar_hub",
		title: "Grade-A Glass Workspace Floor, 4,800 sq.ft",
		type: "commercial",
		intent: "lease",
		price: 385e3,
		areaSqFt: 4800,
		bedrooms: null,
		bathrooms: 4,
		furnishing: "furnished",
		city: "Bengaluru",
		locality: "100 Feet Road, Indiranagar",
		mapX: 46,
		mapY: 74,
		reraId: "PRM/KA/COM/8812",
		verified: true,
		featured: true,
		brokerId: "b_kavya",
		images: [MEDIA.estateCommercialTower, "/photos/table.jpg"],
		amenities: [
			"64 workstations",
			"3 acoustic pods",
			"100% DG backup",
			"Metro 300m"
		],
		description: "Plug-and-play sunlit executive floor featuring acoustic baffles, oak collaboration tables, boardroom AV, and dedicated reception.",
		createdAt: ago(1, 2),
		status: "available"
	},
	{
		id: "prop_mulshi_plot",
		title: "Demarcated Hillside NA Villa Plot, 6,200 sq.ft",
		type: "land",
		intent: "buy",
		price: 118e5,
		areaSqFt: 6200,
		bedrooms: null,
		bathrooms: null,
		furnishing: "na",
		city: "Pune",
		locality: "Mulshi Valley Corridor",
		mapX: 30,
		mapY: 61,
		reraId: "P52100051090",
		verified: true,
		featured: true,
		brokerId: "b_siddharth",
		images: [MEDIA.estateLandPlot],
		amenities: [
			"Clear 7/12 extract",
			"12m paved road",
			"Underground water & power",
			"Gated perimeter"
		],
		description: "Collector-sanctioned NA residential plot inside a quiet lakeside enclave 35 minutes from Kothrud. Immediate registration and boundary demarcation complete.",
		createdAt: ago(1, 7),
		status: "available"
	},
	{
		id: "prop_gk2_floor",
		title: "Sunlit 4 BHK Designer Builder Floor",
		type: "residential",
		intent: "rent",
		price: 145e3,
		areaSqFt: 2800,
		bedrooms: 4,
		bathrooms: 4,
		furnishing: "furnished",
		city: "Delhi",
		locality: "Greater Kailash II",
		mapX: 43,
		mapY: 26,
		reraId: "DLRERA2025R0192",
		verified: true,
		featured: false,
		brokerId: "b_nisha",
		images: ["/photos/flat.jpg", "/photos/dine.jpg"],
		amenities: [
			"Private lift",
			"Italian marble",
			"Servant quarter",
			"Park facing"
		],
		description: "Newly completed second-floor residence overlooking central park. Custom oak joinery, modular kitchen, and dual stilt parking bays.",
		createdAt: ago(2, 5),
		status: "available"
	},
	{
		id: "prop_koramangala_studio",
		title: "Corner Retail & Café Unit, Ground Floor",
		type: "commercial",
		intent: "buy",
		price: 265e5,
		areaSqFt: 1650,
		bedrooms: null,
		bathrooms: 2,
		furnishing: "semi-furnished",
		city: "Bengaluru",
		locality: "4th Block, Koramangala",
		mapX: 48,
		mapY: 76,
		reraId: "PRM/KA/RET/4021",
		verified: false,
		featured: false,
		brokerId: "b_kavya",
		images: [MEDIA.estateCommercialTower],
		amenities: [
			"28ft glass frontage",
			"Grease trap ready",
			"3-phase power",
			"Valet bay"
		],
		description: "High-footfall corner commercial unit suited for flagship retail, specialty café, or boutique studio. Active occupancy certificate.",
		createdAt: ago(3, 4),
		status: "available"
	},
	{
		id: "prop_adyar_apt",
		title: "East-Facing 2 BHK Garden Apartment",
		type: "residential",
		intent: "rent",
		price: 36e3,
		areaSqFt: 1180,
		bedrooms: 2,
		bathrooms: 2,
		furnishing: "furnished",
		city: "Chennai",
		locality: "Adyar Boat Club Road",
		mapX: 54,
		mapY: 79,
		reraId: "TN/29/BLD/0241",
		verified: true,
		featured: false,
		brokerId: "b_kavya",
		images: ["/photos/flat.jpg", "/photos/bed.jpg"],
		amenities: [
			"Covered parking",
			"Modular kitchen",
			"Balcony garden",
			"Security"
		],
		description: "Quiet tree-lined street, abundant cross ventilation, wardrobes in both bedrooms, and walkable access to Adyar river promenade.",
		createdAt: ago(4, 1),
		status: "available"
	},
	{
		id: "prop_powai_lake",
		title: "Lakeside 3 BHK Loft with Study",
		type: "residential",
		intent: "lease",
		price: 11e4,
		areaSqFt: 1790,
		bedrooms: 3,
		bathrooms: 3,
		furnishing: "furnished",
		city: "Mumbai",
		locality: "Hiranandani Gardens, Powai",
		mapX: 28,
		mapY: 56,
		reraId: "P51800039901",
		verified: true,
		featured: false,
		brokerId: "b_aravind",
		images: [MEDIA.estateModernVilla, "/photos/sofa.jpg"],
		amenities: [
			"Clubhouse access",
			"Home office nook",
			"High floor",
			"2 parking slots"
		],
		description: "Corporate-ready lease apartment overlooking Powai Lake, complete with ergonomic study room and full appliance package.",
		createdAt: ago(5),
		status: "available"
	},
	{
		id: "prop_hyderabad_tech_land",
		title: "Commercial Corner Plot near Financial District",
		type: "land",
		intent: "lease",
		price: 29e4,
		areaSqFt: 14500,
		bedrooms: null,
		bathrooms: null,
		furnishing: "na",
		city: "Hyderabad",
		locality: "Nanakramguda, Gachibowli",
		mapX: 51,
		mapY: 62,
		reraId: "P02400006712",
		verified: true,
		featured: false,
		brokerId: "b_siddharth",
		images: [MEDIA.estateLandPlot],
		amenities: [
			"100ft highway frontage",
			"Commercial zoning",
			"Long lease 15y",
			"Boundary wall"
		],
		description: "Prime build-to-suit commercial land parcel along the ORR service corridor, ideal for EV showroom, logistics hub, or modular office.",
		createdAt: ago(6),
		status: "available"
	}
];
var SEED_SITE_VISITS = [{
	id: "sv_1",
	propertyId: "prop_bandra_sky",
	propertyTitle: "Skyline Terrace Residence, 3 BHK Sea-View",
	brokerName: "Aravind Deshmukh",
	visitorName: "Riya Sen",
	visitorPhone: "90000 10001",
	date: "2026-12-12",
	slot: "11:00 AM",
	mode: "in-person",
	status: "scheduled",
	createdAt: ago(0, 6)
}];
function queryProperties(properties, q) {
	const text = q.q?.trim().toLowerCase() ?? "";
	return properties.filter((p) => {
		if (q.type && p.type !== q.type) return false;
		if (q.intent && p.intent !== q.intent) return false;
		if (q.city && q.city !== "All India" && p.city !== q.city) return false;
		if (q.furnishing && p.furnishing !== q.furnishing) return false;
		if (q.minBeds && (!p.bedrooms || p.bedrooms < q.minBeds)) return false;
		if (q.maxPrice != null && p.price > q.maxPrice) return false;
		if (q.verifiedOnly && !p.verified) return false;
		if (text) {
			if (!`${p.title} ${p.locality} ${p.city} ${p.type} ${p.description}`.toLowerCase().includes(text)) return false;
		}
		return true;
	}).sort((a, b) => {
		if (a.featured !== b.featured) return a.featured ? -1 : 1;
		return b.createdAt - a.createdAt;
	});
}
function formatPropertyPrice(p) {
	const formatted = formatCompactInr(p.price);
	return p.intent === "rent" || p.intent === "lease" ? `${formatted}/mo` : formatted;
}
var SEED_LOCAL_AGENCY = {
	applied: true,
	name: "Riya Sen",
	phone: "+91 90000 10001",
	city: "Mumbai",
	experience: "3 years sourcing pre-owned Apple devices, mirrorless cameras, and home furnishings across Bandra & Andheri.",
	status: "approved",
	tier: "Certified Inspector",
	commissionRate: 6
};
var SEED_AGENCY_LEADS = [
	{
		id: "lead_1",
		sellerName: "Kunal Deshpande",
		itemTitle: "MacBook Pro 14 M3, 18 GB",
		category: "electronics",
		city: "Mumbai",
		askingPrice: 108e3,
		estimatedResale: 124e3,
		stage: "inspected",
		inspectionNotes: "Battery cycle count 42, zero dead pixels, original 70W MagSafe charger verified.",
		createdAt: ago(0, 4)
	},
	{
		id: "lead_2",
		sellerName: "Sana Sheikh",
		itemTitle: "Sony A7 IV Body + 28-70mm",
		category: "electronics",
		city: "Mumbai",
		askingPrice: 142e3,
		estimatedResale: 162e3,
		stage: "valued",
		inspectionNotes: "Shutter count 8,400, clean sensor, original invoice & dual batteries present.",
		createdAt: ago(1, 3)
	},
	{
		id: "lead_3",
		sellerName: "Harshvardhan Nair",
		itemTitle: "Royal Enfield Interceptor 650 (2023)",
		category: "vehicles",
		city: "Pune",
		askingPrice: 245e3,
		estimatedResale: 278e3,
		stage: "sourced",
		inspectionNotes: "Scheduled physical inspection & RC verification in Kothrud.",
		createdAt: ago(2)
	}
];
var SEED_AGENCY_INVENTORY = [
	{
		id: "inv_1",
		title: "iPhone 15 Pro 256 GB, Natural Titanium",
		category: "mobiles",
		city: "Mumbai",
		acquiredCost: 76e3,
		listPrice: 86500,
		grade: "A+",
		status: "in-stock",
		createdAt: ago(1)
	},
	{
		id: "inv_2",
		title: "Herman Miller Aeron Size B",
		category: "furniture",
		city: "Bengaluru",
		acquiredCost: 44e3,
		listPrice: 54900,
		grade: "A",
		status: "reserved",
		createdAt: ago(3)
	},
	{
		id: "inv_3",
		title: "Fujifilm X-T5 Mirrorless Body",
		category: "electronics",
		city: "Mumbai",
		acquiredCost: 92e3,
		listPrice: 106e3,
		grade: "A+",
		status: "sold",
		createdAt: ago(6)
	}
];
var SEED_AGENCY_DEALS = [
	{
		id: "deal_1",
		title: "Fujifilm X-T5 Mirrorless Body (Verified Resale)",
		direction: "sell",
		amount: 106e3,
		commissionRate: 6,
		commissionAmount: 6360,
		status: "completed",
		partnerName: "Riya Sen",
		city: "Mumbai",
		createdAt: ago(5)
	},
	{
		id: "deal_2",
		title: "iPhone 15 Pro 256 GB — Direct Seller Acquisition",
		direction: "buy",
		amount: 76e3,
		commissionRate: 6,
		commissionAmount: 4560,
		status: "accepted",
		partnerName: "Riya Sen",
		city: "Mumbai",
		createdAt: ago(2)
	},
	{
		id: "deal_3",
		title: "MacBook Pro 14 M3 — Inspection & Buy Quote",
		direction: "buy",
		amount: 108e3,
		commissionRate: 6,
		commissionAmount: 6480,
		status: "submitted",
		partnerName: "Riya Sen",
		city: "Mumbai",
		createdAt: ago(0, 3)
	}
];
var SEED_PAYOUTS = [{
	id: "pay_1",
	partnerName: "Riya Sen",
	amount: 6360,
	upiOrBank: "riya.sen@okicici (Simulated)",
	status: "simulated-paid",
	createdAt: ago(4)
}];
function estimateValuation(input) {
	const conditionFactor = {
		new: .92,
		"like-new": .84,
		good: .72,
		fair: .56
	};
	const agePenalty = Math.max(.45, 1 - input.ageYears * .09);
	const demand = {
		mobiles: 1.04,
		electronics: 1.02,
		vehicles: .98,
		furniture: .9,
		appliances: .88
	}[input.category] ?? .94;
	const resaleEstimate = Math.max(500, Math.round(input.basePrice * conditionFactor[input.condition] * agePenalty * demand / 100) * 100);
	return {
		buyOffer: Math.round(resaleEstimate * .84 / 100) * 100,
		resaleEstimate,
		partnerCommission: Math.round(resaleEstimate * input.commissionRate / 100)
	};
}
var PREMIUM_PLANS = [
	{
		id: "elite-buyer",
		name: "Elite Buyer",
		audience: "For high-intent buyers & property seekers",
		price: 999,
		cadence: "per month",
		kind: "subscription",
		limits: [
			{
				label: "Priority inspections",
				value: "Unlimited"
			},
			{
				label: "Platform convenience fee",
				value: "₹0"
			},
			{
				label: "Early listing alerts",
				value: "30 min head start"
			}
		],
		features: [
			"Direct broker & verified seller phone unlock",
			"Priority real estate site visit slots",
			"Agency inspection report access on electronics & vehicles"
		]
	},
	{
		id: "elite-seller",
		name: "Elite Seller",
		audience: "For power individuals & collectors",
		price: 1499,
		cadence: "per month",
		kind: "subscription",
		limits: [
			{
				label: "Featured ad boosts",
				value: "5 / month"
			},
			{
				label: "Active ad slots",
				value: "15 concurrent"
			},
			{
				label: "Search ranking lift",
				value: "Top-row priority"
			}
		],
		features: [
			"Verified Seller badge on every active ad",
			"Auto-bump every 48 hours in local city feeds",
			"Buyer intent insights & view conversion stats"
		]
	},
	{
		id: "business-pro",
		name: "Business Pro Storefront",
		audience: "For multi-category resellers & dealers",
		price: 4999,
		cadence: "per month",
		kind: "subscription",
		limits: [
			{
				label: "Active listings",
				value: "50 concurrent"
			},
			{
				label: "Featured slots",
				value: "15 / month"
			},
			{
				label: "City coverage",
				value: "Up to 5 cities"
			}
		],
		features: [
			"Dedicated dealer storefront & verified trust seal",
			"Bulk inventory upload & multi-agent chat routing",
			"Agency sourcing priority for verified stock"
		]
	},
	{
		id: "developer-pack",
		name: "Real Estate Developer Pack",
		audience: "For brokerages & property developers",
		price: 9999,
		cadence: "per month",
		kind: "subscription",
		limits: [
			{
				label: "Property listings",
				value: "Unlimited"
			},
			{
				label: "Map pin spotlights",
				value: "10 / month"
			},
			{
				label: "Site visit calendar",
				value: "Team-wide"
			}
		],
		features: [
			"RERA-verified badge & interactive map priority pin",
			"Automated site-visit scheduling & video walkthroughs",
			"Dedicated brokerage profile with closed-deal ledger"
		]
	}
];
var FEATURED_BOOST_PRODUCT = {
	id: "featured-boost",
	name: "Featured Listing Boost (14 Days)",
	audience: "Single listing visibility boost",
	price: 299,
	cadence: "one-time",
	kind: "boost",
	limits: [{
		label: "Duration",
		value: "14 days"
	}, {
		label: "Placement",
		value: "Featured strip + Top search"
	}],
	features: ["Pins your ad in the Featured strip and top of category search."]
};
var SEED_ORDERS = [{
	id: "ORD-2026-1041",
	items: [{
		id: "ci_seed_1",
		planId: "elite-buyer",
		title: "Elite Buyer Membership",
		unitPrice: 999,
		qty: 1
	}],
	subtotal: 999,
	gst: 180,
	total: 1179,
	paymentMethod: "Simulated UPI",
	status: "simulated-paid",
	createdAt: ago(5)
}];
var SEED_SUBSCRIPTIONS = [{
	id: "sub_1",
	planId: "elite-buyer",
	name: "Elite Buyer",
	price: 999,
	cadence: "per month",
	status: "active",
	renewsOn: "2027-01-05",
	subscriberName: "Riya Sen"
}];
var SEED_ADMIN_USERS = [
	{
		id: "u_riya",
		name: "Riya Sen",
		email: "riya.sen@falcon.demo",
		city: "Mumbai",
		role: "partner",
		tier: "Elite Buyer",
		verified: true,
		status: "active",
		joinedYear: "2026"
	},
	{
		id: "u_aisha",
		name: "Aisha Qureshi",
		email: "aisha.q@falcon.demo",
		city: "Mumbai",
		role: "member",
		tier: "Elite Seller",
		verified: true,
		status: "active",
		joinedYear: "2021"
	},
	{
		id: "u_aravind",
		name: "Aravind Deshmukh",
		email: "aravind@skyline.demo",
		city: "Mumbai",
		role: "broker",
		tier: "Business Pro",
		verified: true,
		status: "active",
		joinedYear: "2018"
	},
	{
		id: "u_vikram",
		name: "Vikram Shah",
		email: "vikram.shah@falcon.demo",
		city: "Delhi",
		role: "member",
		tier: "Standard",
		verified: false,
		status: "active",
		joinedYear: "2018"
	},
	{
		id: "u_kavya",
		name: "Kavya Subramanian",
		email: "kavya@meridian.demo",
		city: "Bengaluru",
		role: "broker",
		tier: "Business Pro",
		verified: true,
		status: "active",
		joinedYear: "2020"
	}
];
var DEFAULT_PLATFORM_SETTINGS = {
	commissionPercent: 6,
	featuredFeeInr: 299,
	siteVisitDepositInr: 0,
	autoApprovePrototypeAds: true,
	maintenanceBanner: ""
};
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
		className: cn("font-mono tabular-nums font-semibold tracking-tight", className),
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
		className: cn("grid min-h-11 min-w-11 place-items-center rounded-full transition-transform duration-150 ease-out active:scale-[0.96]", light ? "bg-surface/95 text-ink shadow-sheet backdrop-blur-sm" : "text-ink hover:bg-desk"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
			className: "size-5",
			strokeWidth: 2
		})
	});
}
function ScreenHeader({ title, onBack, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-line bg-surface/95 px-2 backdrop-blur-md md:px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { onBack }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "min-w-0 flex-1 truncate text-base font-bold tracking-tight text-ink",
				children: title
			}),
			right ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 pr-1",
				children: right
			}) : null
		]
	});
}
function EmptyState({ icon, title, body, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-sm flex-col items-center px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid size-14 place-items-center rounded-card border border-line bg-surface text-navy",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-5 text-lg font-bold tracking-tight text-ink",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-sm leading-relaxed text-muted",
				children: body
			}),
			action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: action
			}) : null
		]
	});
}
function Avatar({ name }) {
	const letter = name.trim().charAt(0).toUpperCase() || "F";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-surface",
		children: letter
	});
}
var press = "transition-transform duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-sm font-semibold text-ink",
			children: label
		}), children]
	});
}
var fieldClass = "h-11 w-full rounded-control border border-line bg-surface px-3.5 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted focus:border-navy focus:shadow-[0_0_0_3px_rgb(10_61_122_/_0.12)]";
function TextLink({ to, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: cn(press, "inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-surface whitespace-nowrap", className),
		children
	});
}
var fresh = () => ({
	listings: SEED_LISTINGS,
	threads: SEED_THREADS,
	saved: [],
	reported: [],
	city: "Mumbai",
	profile: DEFAULT_PROFILE,
	recent: [],
	locationOpen: false,
	language: "en",
	properties: SEED_PROPERTIES,
	savedProperties: ["prop_bandra_sky"],
	siteVisits: SEED_SITE_VISITS,
	localAgency: SEED_LOCAL_AGENCY,
	agencyLeads: SEED_AGENCY_LEADS,
	agencyInventory: SEED_AGENCY_INVENTORY,
	agencyDeals: SEED_AGENCY_DEALS,
	payoutRequests: SEED_PAYOUTS,
	cart: [],
	orders: SEED_ORDERS,
	subscriptions: SEED_SUBSCRIPTIONS,
	adminUsers: SEED_ADMIN_USERS,
	platformSettings: DEFAULT_PLATFORM_SETTINGS
});
var useMarket = create()(persist((set, get) => ({
	...fresh(),
	setCity: (city) => set({ city }),
	setLocationOpen: (locationOpen) => set({ locationOpen }),
	setLanguage: (language) => set({ language }),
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
	toggleSavedProperty: (id) => set((state) => ({ savedProperties: state.savedProperties.includes(id) ? state.savedProperties.filter((p) => p !== id) : [id, ...state.savedProperties] })),
	bookSiteVisit: (visit) => {
		const id = `sv_${Date.now().toString(36)}`;
		const record = {
			...visit,
			id,
			status: "scheduled",
			createdAt: Date.now()
		};
		set((state) => ({ siteVisits: [record, ...state.siteVisits] }));
		return id;
	},
	updateSiteVisitStatus: (id, status) => set((state) => ({ siteVisits: state.siteVisits.map((v) => v.id === id ? {
		...v,
		status
	} : v) })),
	addProperty: (draft) => {
		const id = `prop_${Date.now().toString(36)}`;
		const prop = {
			...draft,
			id,
			verified: false,
			featured: false,
			status: "available",
			createdAt: Date.now()
		};
		set((state) => ({ properties: [prop, ...state.properties] }));
		return id;
	},
	togglePropertyVerified: (id) => set((state) => ({ properties: state.properties.map((p) => p.id === id ? {
		...p,
		verified: !p.verified
	} : p) })),
	togglePropertyFeatured: (id) => set((state) => ({ properties: state.properties.map((p) => p.id === id ? {
		...p,
		featured: !p.featured
	} : p) })),
	setPropertyStatus: (id, status) => set((state) => ({ properties: state.properties.map((p) => p.id === id ? {
		...p,
		status
	} : p) })),
	applyLocalAgency: (input) => set((state) => ({ localAgency: {
		...state.localAgency,
		applied: true,
		name: input.name,
		phone: input.phone,
		city: input.city,
		experience: input.experience,
		status: "pending"
	} })),
	setLocalAgencyStatus: (status) => set((state) => ({ localAgency: {
		...state.localAgency,
		applied: true,
		status
	} })),
	setLocalAgencyRate: (commissionRate) => set((state) => ({ localAgency: {
		...state.localAgency,
		commissionRate
	} })),
	addAgencyLead: (lead) => set((state) => ({ agencyLeads: [{
		...lead,
		id: `lead_${Date.now().toString(36)}`,
		createdAt: Date.now()
	}, ...state.agencyLeads] })),
	updateLeadStage: (id, stage) => set((state) => ({ agencyLeads: state.agencyLeads.map((l) => l.id === id ? {
		...l,
		stage
	} : l) })),
	addAgencyInventory: (item) => set((state) => ({ agencyInventory: [{
		...item,
		id: `inv_${Date.now().toString(36)}`,
		createdAt: Date.now()
	}, ...state.agencyInventory] })),
	setInventoryStatus: (id, status) => set((state) => ({ agencyInventory: state.agencyInventory.map((i) => i.id === id ? {
		...i,
		status
	} : i) })),
	submitLocalDeal: (deal) => set((state) => {
		const rate = state.localAgency.commissionRate || state.platformSettings.commissionPercent;
		return { agencyDeals: [{
			id: `deal_${Date.now().toString(36)}`,
			title: deal.title,
			direction: deal.direction,
			amount: deal.amount,
			commissionRate: rate,
			commissionAmount: Math.round(deal.amount * rate / 100),
			status: "submitted",
			partnerName: state.localAgency.name || state.profile.name,
			city: state.localAgency.city || state.profile.city,
			createdAt: Date.now()
		}, ...state.agencyDeals] };
	}),
	reviewLocalDeal: (id, status) => set((state) => ({ agencyDeals: state.agencyDeals.map((d) => d.id === id ? {
		...d,
		status
	} : d) })),
	requestPayout: (amount, upiOrBank) => set((state) => ({ payoutRequests: [{
		id: `pay_${Date.now().toString(36)}`,
		partnerName: state.localAgency.name || state.profile.name,
		amount,
		upiOrBank,
		status: "pending",
		createdAt: Date.now()
	}, ...state.payoutRequests] })),
	reviewPayout: (id, status) => set((state) => ({ payoutRequests: state.payoutRequests.map((p) => p.id === id ? {
		...p,
		status
	} : p) })),
	addToCart: (planId, targetListingId) => set((state) => {
		const catalogItem = planId === "featured-boost" ? FEATURED_BOOST_PRODUCT : PREMIUM_PLANS.find((p) => p.id === planId);
		if (!catalogItem) return state;
		const unitPrice = planId === "featured-boost" ? state.platformSettings.featuredFeeInr : catalogItem.price;
		const listingTitle = targetListingId ? state.listings.find((l) => l.id === targetListingId)?.title ?? state.properties.find((p) => p.id === targetListingId)?.title : void 0;
		const title = listingTitle ? `${catalogItem.name} · ${listingTitle}` : catalogItem.name;
		const existing = state.cart.find((c) => c.planId === planId && c.targetListingId === targetListingId);
		if (existing) return { cart: state.cart.map((c) => c.id === existing.id ? {
			...c,
			qty: c.qty + 1
		} : c) };
		return { cart: [...state.cart, {
			id: `ci_${Date.now().toString(36)}`,
			planId,
			title,
			unitPrice,
			qty: 1,
			targetListingId
		}] };
	}),
	updateCartQty: (id, qty) => set((state) => ({ cart: qty <= 0 ? state.cart.filter((c) => c.id !== id) : state.cart.map((c) => c.id === id ? {
		...c,
		qty
	} : c) })),
	removeFromCart: (id) => set((state) => ({ cart: state.cart.filter((c) => c.id !== id) })),
	clearCart: () => set({ cart: [] }),
	checkout: (paymentMethod) => {
		const state = get();
		if (!state.cart.length) return null;
		const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
		const gst = Math.round(subtotal * .18);
		const total = subtotal + gst;
		const order = {
			id: `ORD-2026-${Math.floor(1050 + Math.random() * 8900)}`,
			items: state.cart,
			subtotal,
			gst,
			total,
			paymentMethod,
			status: "simulated-paid",
			createdAt: Date.now()
		};
		const newSubs = [];
		const boostedListingIds = /* @__PURE__ */ new Set();
		for (const item of state.cart) if (item.planId === "featured-boost" && item.targetListingId) boostedListingIds.add(item.targetListingId);
		else {
			const plan = PREMIUM_PLANS.find((p) => p.id === item.planId);
			if (plan && !state.subscriptions.some((s) => s.planId === plan.id && s.status === "active")) newSubs.push({
				id: `sub_${Date.now().toString(36)}_${plan.id}`,
				planId: plan.id,
				name: plan.name,
				price: plan.price,
				cadence: plan.cadence,
				status: "active",
				renewsOn: "2027-01-10",
				subscriberName: state.profile.name
			});
		}
		set({
			cart: [],
			orders: [order, ...state.orders],
			subscriptions: [...newSubs, ...state.subscriptions],
			listings: state.listings.map((l) => boostedListingIds.has(l.id) ? {
				...l,
				featured: true
			} : l),
			properties: state.properties.map((p) => boostedListingIds.has(p.id) ? {
				...p,
				featured: true
			} : p)
		});
		return order;
	},
	cancelSubscription: (id) => set((state) => ({ subscriptions: state.subscriptions.map((s) => s.id === id ? {
		...s,
		status: "cancelled"
	} : s) })),
	updateUserStatus: (id, status) => set((state) => ({ adminUsers: state.adminUsers.map((u) => u.id === id ? {
		...u,
		status
	} : u) })),
	updateUserTier: (id, tier) => set((state) => ({ adminUsers: state.adminUsers.map((u) => u.id === id ? {
		...u,
		tier
	} : u) })),
	toggleUserVerified: (id) => set((state) => ({ adminUsers: state.adminUsers.map((u) => u.id === id ? {
		...u,
		verified: !u.verified
	} : u) })),
	toggleListingVerified: (id) => set((state) => ({ listings: state.listings.map((l) => l.id === id ? {
		...l,
		verifiedByAgency: !l.verifiedByAgency
	} : l) })),
	toggleListingFeatured: (id) => set((state) => ({ listings: state.listings.map((l) => l.id === id ? {
		...l,
		featured: !l.featured
	} : l) })),
	toggleListingFlag: (id) => set((state) => ({ listings: state.listings.map((l) => l.id === id ? {
		...l,
		flagged: !l.flagged
	} : l) })),
	updatePlatformSettings: (patch) => set((state) => ({ platformSettings: {
		...state.platformSettings,
		...patch
	} })),
	reset: () => set(fresh())
}), {
	name: "falcon-market-v2",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true,
	partialize: (state) => ({
		listings: state.listings,
		threads: state.threads,
		saved: state.saved,
		reported: state.reported,
		city: state.city,
		profile: state.profile,
		recent: state.recent,
		language: state.language,
		properties: state.properties,
		savedProperties: state.savedProperties,
		siteVisits: state.siteVisits,
		localAgency: state.localAgency,
		agencyLeads: state.agencyLeads,
		agencyInventory: state.agencyInventory,
		agencyDeals: state.agencyDeals,
		payoutRequests: state.payoutRequests,
		cart: state.cart,
		orders: state.orders,
		subscriptions: state.subscriptions,
		adminUsers: state.adminUsers,
		platformSettings: state.platformSettings
	})
}));
function unreadTotal(threads) {
	return threads.reduce((sum, thread) => sum + thread.unread, 0);
}
function hideMobileNav(pathname) {
	return pathname.startsWith("/listing") || pathname.startsWith("/property") || pathname === "/sell" || pathname.startsWith("/search") || /^\/chats\/.+/.test(pathname);
}
function AppShell({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const scroller = (0, import_react.useRef)(null);
	const city = useMarket((state) => state.city);
	const threads = useMarket((state) => state.threads);
	const cartCount = useMarket((state) => state.cart.reduce((s, i) => s + i.qty, 0));
	const banner = useMarket((state) => state.platformSettings.maintenanceBanner);
	const locationOpen = useMarket((state) => state.locationOpen);
	const setLocationOpen = useMarket((state) => state.setLocationOpen);
	const setCity = useMarket((state) => state.setCity);
	const unread = unreadTotal(threads);
	const navHidden = hideMobileNav(pathname);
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
		className: "flex min-h-dvh w-full flex-col bg-paper text-ink",
		children: [
			banner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-line bg-navy px-4 py-1.5 text-center text-xs font-medium text-surface",
				children: banner
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 hidden h-16 border-b border-line bg-surface/95 backdrop-blur-md md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex shrink-0 items-center gap-2.5 text-lg font-extrabold tracking-tight text-navy whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 32 32",
								className: "size-7 shrink-0",
								"aria-hidden": "true",
								fill: "none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									width: "32",
									height: "32",
									rx: "8",
									fill: "#0A3D7A"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M8 21L15.5 9.5L19 14.5L24 10.5L18.5 22.5H13.5L16.2 16.8L12.5 21H8Z",
									fill: "#0099B8"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Falcon" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "flex items-center gap-7 text-sm font-semibold text-muted",
							"aria-label": "Primary desktop navigation",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopNavLink, {
									to: "/",
									active: pathname === "/" || pathname.startsWith("/category") || pathname.startsWith("/search"),
									children: "Marketplace"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopNavLink, {
									to: "/real-estate",
									active: pathname.startsWith("/real-estate") || pathname.startsWith("/property"),
									children: "Real Estate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopNavLink, {
									to: "/agency",
									active: pathname.startsWith("/agency"),
									children: "Agency"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopNavLink, {
									to: "/premium",
									active: pathname.startsWith("/premium"),
									children: "Premium"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopNavLink, {
									to: "/admin",
									active: pathname.startsWith("/admin"),
									children: "Admin"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/chats",
									"aria-label": "Messages",
									className: "relative grid size-10 place-items-center rounded-control text-muted transition-colors hover:bg-desk hover:text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1.5 right-1.5 size-2 rounded-full bg-brand" }) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/account",
									search: { section: "cart" },
									"aria-label": "Cart",
									className: "relative grid size-10 place-items-center rounded-control text-muted transition-colors hover:bg-desk hover:text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }), cartCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-navy px-1 font-mono text-[10px] font-semibold text-surface",
										children: cartCount
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/account",
									search: {},
									"aria-label": "Account",
									className: cn("grid size-10 place-items-center rounded-control transition-colors hover:bg-desk", pathname.startsWith("/account") ? "bg-brand-soft text-navy" : "text-muted hover:text-ink"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUser, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/sell",
									search: { edit: "" },
									className: cn(press, "inline-flex h-10 items-center gap-1.5 rounded-control bg-navy px-4 text-sm font-semibold text-surface whitespace-nowrap shrink-0 hover:bg-navy/90"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Post ad"]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: scroller,
				className: cn("mx-auto w-full flex-1", navHidden ? "pb-4 md:pb-10" : "pb-24 md:pb-12"),
				children
			}),
			navHidden ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
				pathname,
				unread
			}),
			locationOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs md:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex max-h-[82dvh] w-full flex-col rounded-t-card bg-surface shadow-sheet md:max-w-md md:rounded-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-14 items-center justify-between border-b border-line px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-ink",
							children: "Select location"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close",
							onClick: () => setLocationOpen(false),
							className: cn(press, "grid size-11 place-items-center rounded-full hover:bg-desk"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-h-0 flex-1 overflow-y-auto p-4",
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
								className: "mt-4 mb-2 px-1 text-xs font-semibold text-muted",
								children: "Major cities"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 gap-1.5 sm:grid-cols-2",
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
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "top-center" })
		]
	});
}
function DesktopNavLink({ to, active, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: cn("relative py-5 text-sm whitespace-nowrap shrink-0 transition-colors hover:text-ink", active ? "text-navy font-bold" : "text-muted font-medium"),
		children: [children, active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute inset-x-0 bottom-0 h-0.5 bg-navy",
			"aria-hidden": "true"
		}) : null]
	});
}
function CityButton({ label, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn(press, "flex min-h-11 w-full items-center gap-2.5 rounded-control border px-3.5 text-left text-sm font-semibold transition-colors", active ? "border-navy bg-brand-soft text-navy" : "border-line bg-surface text-ink hover:bg-paper"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 shrink-0 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "truncate",
			children: label
		})]
	});
}
function BottomNav({ pathname, unread }) {
	const items = [
		{
			to: "/",
			label: "Market",
			icon: House,
			on: pathname === "/" || pathname.startsWith("/category")
		},
		{
			to: "/real-estate",
			label: "Estate",
			icon: Building2,
			on: pathname.startsWith("/real-estate") || pathname.startsWith("/property")
		},
		{
			to: "/chats",
			label: "Chats",
			icon: MessageCircle,
			on: pathname.startsWith("/chats"),
			badge: unread
		},
		{
			to: "/account",
			label: "Account",
			icon: CircleUser,
			on: pathname.startsWith("/account") || pathname.startsWith("/saved") || pathname.startsWith("/ads") || pathname.startsWith("/agency") || pathname.startsWith("/premium") || pathname.startsWith("/admin")
		}
	];
	const left = items.slice(0, 2);
	const right = items.slice(2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "safe-bottom fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-surface/95 px-1 pt-1.5 backdrop-blur-md md:hidden",
		"aria-label": "Primary mobile navigation",
		children: [
			left.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavTab, {
				to: item.to,
				label: item.label,
				icon: item.icon,
				on: item.on
			}, item.to)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/sell",
				search: { edit: "" },
				className: cn(press, "flex flex-col items-center gap-0.5 pb-1 text-[11px] font-semibold text-muted"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "-mt-4 grid size-12 place-items-center rounded-full bg-navy text-surface shadow-fab ring-4 ring-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
						className: "size-6",
						strokeWidth: 2.25
					})
				}), "Sell"]
			}),
			right.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavTab, {
				to: item.to,
				label: item.label,
				icon: item.icon,
				on: item.on,
				badge: "badge" in item ? item.badge : 0
			}, item.to))
		]
	});
}
function NavTab({ to, label, icon: Icon, on, badge = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		search: to === "/account" ? {} : void 0,
		"aria-current": on ? "page" : void 0,
		className: cn(press, "flex min-h-11 flex-col items-center justify-center gap-0.5 pb-0.5 text-[11px] font-semibold whitespace-nowrap", on ? "text-navy" : "text-muted"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "relative grid size-7 place-items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "size-5",
				strokeWidth: on ? 2.25 : 1.75
			}), badge > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 font-mono text-[10px] font-semibold text-surface",
				children: badge
			}) : null]
		}), label]
	});
}
var styles_default = "/assets/styles-yoKtq2G6.css";
var APP_NAME = "Falcon — Commerce, Real Estate & Partner Network";
var Route$18 = createRootRoute({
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
				content: "Falcon — verified peer-to-peer marketplace, real estate discovery, authorized partner agency network, and premium seller tools."
			},
			{
				name: "theme-color",
				content: "#0a3d7a"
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
				href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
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
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	})
});
var $$splitComponentImporter$16 = () => import("./routes-y1iXLdB-.mjs");
var Route$17 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./account-CsplZ_WH.mjs");
var sections = [
	"agency",
	"packages",
	"cart",
	"billing",
	"buyer",
	"seller",
	"notifications",
	"help",
	"language",
	"settings",
	"session"
];
var Route$16 = createFileRoute("/account")({
	validateSearch: (search) => ({ section: sections.includes(search.section) ? search.section : void 0 }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./admin-BOMknrIe.mjs");
var Route$15 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./ads-fsX11yUX.mjs");
var Route$14 = createFileRoute("/ads")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./agency-B2y6OBDO.mjs");
var Route$13 = createFileRoute("/agency")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./chats-aG3BsCIr.mjs");
var Route$12 = createFileRoute("/chats")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./premium-pmGcd5tR.mjs");
var Route$11 = createFileRoute("/premium")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./real-estate-CE1rI1Tt.mjs");
var Route$10 = createFileRoute("/real-estate")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./saved-BE6lbYIW.mjs");
var Route$9 = createFileRoute("/saved")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./search-CEE3tRWr.mjs");
var Route$8 = createFileRoute("/search")({
	validateSearch: (search) => ({
		q: typeof search.q === "string" ? search.q : "",
		cat: typeof search.cat === "string" ? search.cat : "",
		sort: search.sort === "low" || search.sort === "high" ? search.sort : "new",
		cond: typeof search.cond === "string" ? search.cond : "",
		min: typeof search.min === "string" ? search.min : "",
		max: typeof search.max === "string" ? search.max : "",
		scope: search.scope === "all" ? "all" : "city",
		verified: search.verified === true || search.verified === "true",
		negotiable: search.negotiable === true || search.negotiable === "true"
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./sell-7bJVBY-I.mjs");
var Route$7 = createFileRoute("/sell")({
	validateSearch: (search) => ({ edit: typeof search.edit === "string" ? search.edit : "" }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./category._slug-grEyE-Ex.mjs");
var Route$6 = createFileRoute("/category/$slug")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./chats.index-CYPWH8MI.mjs");
var Route$5 = createFileRoute("/chats/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./chats._id--M4s3R-d.mjs");
var Route$4 = createFileRoute("/chats/$id")({
	validateSearch: (search) => ({ draft: typeof search.draft === "string" ? search.draft : "" }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./listing._id-ByBbVr6E.mjs");
var Route$3 = createFileRoute("/listing/$id")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./property._id-DZoIxNaV.mjs");
var Route$2 = createFileRoute("/property/$id")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./seller._id-BYnJMAQc.mjs");
var Route$1 = createFileRoute("/seller/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => import("./server-BNMpYG7w.mjs").then(({ auth }) => auth.handler(request)),
	POST: ({ request }) => import("./server-BNMpYG7w.mjs").then(({ auth }) => auth.handler(request))
} } });
var IndexRoute = Route$17.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$18
});
var AccountRoute = Route$16.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$18
});
var AdminRoute = Route$15.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$18
});
var AdsRoute = Route$14.update({
	id: "/ads",
	path: "/ads",
	getParentRoute: () => Route$18
});
var AgencyRoute = Route$13.update({
	id: "/agency",
	path: "/agency",
	getParentRoute: () => Route$18
});
var ChatsRoute = Route$12.update({
	id: "/chats",
	path: "/chats",
	getParentRoute: () => Route$18
});
var PremiumRoute = Route$11.update({
	id: "/premium",
	path: "/premium",
	getParentRoute: () => Route$18
});
var RealEstateRoute = Route$10.update({
	id: "/real-estate",
	path: "/real-estate",
	getParentRoute: () => Route$18
});
var SavedRoute = Route$9.update({
	id: "/saved",
	path: "/saved",
	getParentRoute: () => Route$18
});
var SearchRoute = Route$8.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$18
});
var SellRoute = Route$7.update({
	id: "/sell",
	path: "/sell",
	getParentRoute: () => Route$18
});
var CategorySlugRoute = Route$6.update({
	id: "/category/$slug",
	path: "/category/$slug",
	getParentRoute: () => Route$18
});
var ChatsIndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => ChatsRoute
});
var ChatsIdRoute = Route$4.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => ChatsRoute
});
var ListingIdRoute = Route$3.update({
	id: "/listing/$id",
	path: "/listing/$id",
	getParentRoute: () => Route$18
});
var PropertyIdRoute = Route$2.update({
	id: "/property/$id",
	path: "/property/$id",
	getParentRoute: () => Route$18
});
var SellerIdRoute = Route$1.update({
	id: "/seller/$id",
	path: "/seller/$id",
	getParentRoute: () => Route$18
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$18
});
var ChatsRouteChildren = {
	ChatsIdRoute,
	ChatsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AccountRoute,
	AdminRoute,
	AdsRoute,
	AgencyRoute,
	ChatsRoute: ChatsRoute._addFileChildren(ChatsRouteChildren),
	PremiumRoute,
	RealEstateRoute,
	SavedRoute,
	SearchRoute,
	SellRoute,
	CategorySlugRoute,
	ListingIdRoute,
	PropertyIdRoute,
	SellerIdRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$18._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { PHOTO_LIBRARY as A, postedAgo as B, ALL_CITY as C, CONDITIONS as D, CITIES as E, conditionLabel as F, MEDIA as G, queryProperties as H, estimateValuation as I, formatInr as L, buyerFollowUp as M, categoryLabel as N, DEFAULT_PLATFORM_SETTINGS as O, clockTime as P, formatPrice as R, cn as S, CATEGORIES as T, replyFor as U, queryListings as V, sellerFor as W, PriceTag as _, Route$4 as a, fieldClass as b, Route$8 as c, useMarket as d, Avatar as f, Field as g, EmptyState as h, Route$3 as i, PREMIUM_PLANS as j, FEATURED_BOOST_PRODUCT as k, Route$16 as l, CategoryIcon as m, Route$1 as n, Route$6 as o, BackButton as p, Route$2 as r, Route$7 as s, router_exports as t, unreadTotal as u, ScreenHeader as v, BROKERS as w, press as x, TextLink as y, formatPropertyPrice as z };
