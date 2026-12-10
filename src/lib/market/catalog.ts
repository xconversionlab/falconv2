import { MEDIA } from "@/lib/market/media";

export type Condition = "new" | "like-new" | "good" | "fair";
export type Kind = "sale" | "rent" | "job";
export type SortKey = "new" | "low" | "high";

export type Listing = {
  id: string;
  title: string;
  price: number;
  kind: Kind;
  negotiable: boolean;
  category: string;
  condition: Condition | null;
  description: string;
  city: string;
  area: string;
  images: string[];
  sellerId: string;
  createdAt: number;
  status: "active" | "sold";
  views: number;
  featured?: boolean;
  verifiedByAgency?: boolean;
  flagged?: boolean;
};

export type Seller = {
  id: string;
  name: string;
  since: string;
  phone: string;
};

export type ChatMessage = {
  id: string;
  from: "me" | "them";
  text: string;
  at: number;
};

export type Thread = {
  id: string;
  listingId: string;
  sellerId: string;
  peerName?: string;
  messages: ChatMessage[];
  unread: number;
};

export type Profile = {
  name: string;
  phone: string;
  city: string;
  area: string;
};

export const ALL_CITY = "All India";

export const CITIES = [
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
  "Chandigarh",
] as const;

export const CATEGORIES = [
  { slug: "mobiles", label: "Mobiles" },
  { slug: "vehicles", label: "Vehicles" },
  { slug: "electronics", label: "Electronics" },
  { slug: "furniture", label: "Furniture" },
  { slug: "fashion", label: "Fashion" },
  { slug: "property", label: "Property" },
  { slug: "appliances", label: "Appliances" },
  { slug: "sports", label: "Sports" },
  { slug: "hobbies", label: "Hobbies" },
  { slug: "jobs", label: "Jobs" },
] as const;

export const CONDITIONS: { id: Condition; label: string }[] = [
  { id: "new", label: "New" },
  { id: "like-new", label: "Like new" },
  { id: "good", label: "Good" },
  { id: "fair", label: "Fair" },
];

export const PHOTO_LIBRARY: Record<string, string[]> = {
  mobiles: ["/photos/phone.jpg", "/photos/phone2.jpg"],
  vehicles: ["/photos/car.jpg", "/photos/car2.jpg", "/photos/moto.jpg", "/photos/cycle.jpg"],
  electronics: [
    "/photos/laptop.jpg",
    "/photos/cans.jpg",
    "/photos/camera.jpg",
    "/photos/tv.jpg",
    "/photos/speaker.jpg",
  ],
  furniture: ["/photos/sofa.jpg", "/photos/dine.jpg", "/photos/bed.jpg"],
  fashion: ["/photos/sneakers.jpg", "/photos/jacket.jpg", "/photos/watch.jpg"],
  property: ["/photos/flat.jpg", "/photos/table.jpg"],
  appliances: ["/photos/fridge.jpg", "/photos/washer.jpg"],
  sports: ["/photos/cycle.jpg"],
  hobbies: ["/photos/guitar2.jpg", "/photos/books.jpg"],
  jobs: [],
};

const DAY = 86_400_000;
const ANCHOR = Date.UTC(2026, 11, 8, 9, 30, 0);
const ago = (days: number, hours = 0) => ANCHOR - days * DAY - hours * 3_600_000;

export const SELLERS: Record<string, Seller> = {
  s_aisha: { id: "s_aisha", name: "Aisha Qureshi", since: "2021", phone: "90000 11021" },
  s_imran: { id: "s_imran", name: "Imran Sheikh", since: "2019", phone: "90000 11044" },
  s_neha: { id: "s_neha", name: "Neha Kulkarni", since: "2022", phone: "90000 11058" },
  s_vikram: { id: "s_vikram", name: "Vikram Shah", since: "2018", phone: "90000 22013" },
  s_rohan: { id: "s_rohan", name: "Rohan Mehta", since: "2019", phone: "90000 33027" },
  s_meera: { id: "s_meera", name: "Meera Iyer", since: "2022", phone: "90000 44016" },
  s_farhan: { id: "s_farhan", name: "Farhan Ali", since: "2020", phone: "90000 55031" },
  s_ananya: { id: "s_ananya", name: "Ananya Rao", since: "2021", phone: "90000 66042" },
  s_leela: { id: "s_leela", name: "Leela Nair", since: "2017", phone: "90000 77018" },
  s_kabir: { id: "s_kabir", name: "Kabir Das", since: "2023", phone: "90000 88009" },
  s_neel: { id: "s_neel", name: "Neel Joshi", since: "2020", phone: "90000 99014" },
  s_tara: { id: "s_tara", name: "Tara Kapoor", since: "2024", phone: "90000 12120" },
  s_dev: { id: "s_dev", name: "Dev Menon", since: "2018", phone: "90000 13131" },
};

export const DEFAULT_PROFILE: Profile = {
  name: "Riya Sen",
  phone: "90000 10001",
  city: "Mumbai",
  area: "Bandra West",
};

export const SEED_LISTINGS: Listing[] = [
  {
    id: "ad_phone",
    title: "Graphite smartphone, 128 GB, unlocked",
    price: 18499,
    kind: "sale",
    negotiable: true,
    category: "mobiles",
    condition: "good",
    description:
      "Daily phone for two years. Battery still gets through a full day, screen has no cracks, and the charger is included. Unlocked for any SIM. Happy to meet in Bandra.",
    city: "Mumbai",
    area: "Bandra West",
    images: ["/photos/phone.jpg"],
    sellerId: "s_aisha",
    createdAt: ago(0, 3),
    status: "active",
    views: 146,
    featured: true,
    verifiedByAgency: true,
  },
  {
    id: "ad_phone2",
    title: "Dual-SIM phone, 128 GB, box included",
    price: 12490,
    kind: "sale",
    negotiable: true,
    category: "mobiles",
    condition: "like-new",
    description:
      "Used lightly as a backup. Dual SIM, fingerprint reader, and the original box. No scratches on the glass. Can meet at a Saket café.",
    city: "Delhi",
    area: "Saket",
    images: ["/photos/phone2.jpg"],
    sellerId: "s_vikram",
    createdAt: ago(1, 2),
    status: "active",
    views: 98,
  },
  {
    id: "ad_car",
    title: "Dark sedan, 2017, single owner",
    price: 485000,
    kind: "sale",
    negotiable: true,
    category: "vehicles",
    condition: "good",
    description:
      "One owner, full service history, and new tyres last monsoon. Air conditioning is cold. Test drive around Kothrud on weekends.",
    city: "Pune",
    area: "Kothrud",
    images: ["/photos/car.jpg"],
    sellerId: "s_rohan",
    createdAt: ago(1, 6),
    status: "active",
    views: 312,
    verifiedByAgency: true,
  },
  {
    id: "ad_suv",
    title: "White SUV, 2020, service history",
    price: 1125000,
    kind: "sale",
    negotiable: true,
    category: "vehicles",
    condition: "good",
    description:
      "Family SUV, always garaged. Service done on time, second key included. Serious buyers can see it in Gachibowli this week.",
    city: "Hyderabad",
    area: "Gachibowli",
    images: ["/photos/car2.jpg"],
    sellerId: "s_farhan",
    createdAt: ago(3),
    status: "active",
    views: 540,
    featured: true,
  },
  {
    id: "ad_moto",
    title: "Roadster motorcycle, garage kept",
    price: 168000,
    kind: "sale",
    negotiable: false,
    category: "vehicles",
    condition: "like-new",
    description:
      "Weekend bike, not a daily commuter. Chain, oil, and brake pads done last month. Helmet and cover go with it. Price is firm.",
    city: "Jaipur",
    area: "C-Scheme",
    images: ["/photos/moto.jpg"],
    sellerId: "s_kabir",
    createdAt: ago(2, 4),
    status: "active",
    views: 221,
  },
  {
    id: "ad_laptop",
    title: "14-inch laptop, 16 GB memory",
    price: 42900,
    kind: "sale",
    negotiable: true,
    category: "electronics",
    condition: "good",
    description:
      "Smooth for writing, browsing, and light photo edits. 16 GB memory, 512 GB storage, battery about six hours. Charger included.",
    city: "Bengaluru",
    area: "Indiranagar",
    images: ["/photos/laptop.jpg"],
    sellerId: "s_meera",
    createdAt: ago(0, 8),
    status: "active",
    views: 188,
    featured: true,
    verifiedByAgency: true,
  },
  {
    id: "ad_cans",
    title: "Over-ear headphones, lightly used",
    price: 5499,
    kind: "sale",
    negotiable: true,
    category: "electronics",
    condition: "like-new",
    description:
      "Cushions are clean, cable has no breaks, and the case is included. Used at a desk, not for commuting. Meet in Hauz Khas.",
    city: "Delhi",
    area: "Hauz Khas",
    images: ["/photos/cans.jpg"],
    sellerId: "s_vikram",
    createdAt: ago(4),
    status: "active",
    views: 76,
  },
  {
    id: "ad_camera",
    title: "Mirrorless camera with kit lens",
    price: 38500,
    kind: "sale",
    negotiable: true,
    category: "electronics",
    condition: "good",
    description:
      "Body plus the kit zoom. Shutter count is modest, sensor is clean, and both batteries hold a charge. Strap and bag included.",
    city: "Mumbai",
    area: "Andheri West",
    images: ["/photos/camera.jpg"],
    sellerId: "s_aisha",
    createdAt: ago(2),
    status: "active",
    views: 134,
    verifiedByAgency: true,
  },
  {
    id: "ad_tv",
    title: "43-inch television, wall mount extra",
    price: 18999,
    kind: "sale",
    negotiable: true,
    category: "electronics",
    condition: "good",
    description:
      "Clear picture, remote works, and there are no dead pixels. Buyer collects from Velachery. Wall mount can go for a little more.",
    city: "Chennai",
    area: "Velachery",
    images: ["/photos/tv.jpg"],
    sellerId: "s_ananya",
    createdAt: ago(5),
    status: "active",
    views: 203,
  },
  {
    id: "ad_speaker",
    title: "Portable speaker, room-filling sound",
    price: 2499,
    kind: "sale",
    negotiable: false,
    category: "electronics",
    condition: "new",
    description:
      "Opened once to test. Battery, cable, and box are all here. Too similar to a speaker I already own. Price is firm.",
    city: "Mumbai",
    area: "Powai",
    images: ["/photos/speaker.jpg"],
    sellerId: "s_aisha",
    createdAt: ago(0, 1),
    status: "active",
    views: 41,
  },
  {
    id: "ad_sofa",
    title: "Three-seat sofa, deep green",
    price: 14500,
    kind: "sale",
    negotiable: true,
    category: "furniture",
    condition: "good",
    description:
      "Solid frame, no tears, and the colour is still even. It fit a 3-seater living room. You will need a small tempo from Andheri East.",
    city: "Mumbai",
    area: "Andheri East",
    images: ["/photos/sofa.jpg"],
    sellerId: "s_imran",
    createdAt: ago(1),
    status: "active",
    views: 167,
  },
  {
    id: "ad_table",
    title: "Oak dining table for four",
    price: 22000,
    kind: "sale",
    negotiable: true,
    category: "furniture",
    condition: "like-new",
    description:
      "Table and four chairs. A few faint marks on the top, nothing deep. Smoke-free home. Pickup from Jayanagar only.",
    city: "Bengaluru",
    area: "Jayanagar",
    images: ["/photos/dine.jpg"],
    sellerId: "s_meera",
    createdAt: ago(6),
    status: "active",
    views: 119,
  },
  {
    id: "ad_bed",
    title: "Queen bed with upholstered headboard",
    price: 16000,
    kind: "sale",
    negotiable: true,
    category: "furniture",
    condition: "good",
    description:
      "Queen frame and tall headboard. Mattress is not included. Easy to dismantle. Available any evening in Salt Lake.",
    city: "Kolkata",
    area: "Salt Lake",
    images: ["/photos/bed.jpg"],
    sellerId: "s_leela",
    createdAt: ago(3, 5),
    status: "active",
    views: 88,
  },
  {
    id: "ad_shoes",
    title: "Court sneakers, size 9, worn twice",
    price: 3200,
    kind: "sale",
    negotiable: true,
    category: "fashion",
    condition: "like-new",
    description:
      "UK 9, worn for two walks. Soles are clean and the box is gone. Meet at a Koramangala metro exit.",
    city: "Bengaluru",
    area: "Koramangala",
    images: ["/photos/sneakers.jpg"],
    sellerId: "s_meera",
    createdAt: ago(2, 7),
    status: "active",
    views: 64,
  },
  {
    id: "ad_jacket",
    title: "Leather jacket, medium",
    price: 4500,
    kind: "sale",
    negotiable: true,
    category: "fashion",
    condition: "good",
    description:
      "Real leather, medium, fits a 38–40 chest. Lining is intact. A little natural creasing, no tears. Greater Kailash pickup.",
    city: "Delhi",
    area: "Greater Kailash",
    images: ["/photos/jacket.jpg"],
    sellerId: "s_vikram",
    createdAt: ago(8),
    status: "active",
    views: 91,
  },
  {
    id: "ad_watch",
    title: "Steel wristwatch, simple dial",
    price: 2800,
    kind: "sale",
    negotiable: true,
    category: "fashion",
    condition: "good",
    description:
      "Keeps time, new battery fitted last week, and the links can be removed. No box. Meet in Gomti Nagar.",
    city: "Lucknow",
    area: "Gomti Nagar",
    images: ["/photos/watch.jpg"],
    sellerId: "s_tara",
    createdAt: ago(4, 3),
    status: "active",
    views: 37,
  },
  {
    id: "ad_flat",
    title: "Furnished 2 BHK for rent, east facing",
    price: 32000,
    kind: "rent",
    negotiable: true,
    category: "property",
    condition: null,
    description:
      "Two bedrooms, one reserved parking slot, and a bright hall. Wardrobes and a modular kitchen stay. Families preferred. Available from the 1st.",
    city: "Chennai",
    area: "Adyar",
    images: ["/photos/flat.jpg", "/photos/table.jpg"],
    sellerId: "s_ananya",
    createdAt: ago(1, 1),
    status: "active",
    views: 406,
  },
  {
    id: "ad_fridge",
    title: "Double-door fridge, still cooling well",
    price: 11000,
    kind: "sale",
    negotiable: true,
    category: "appliances",
    condition: "fair",
    description:
      "About six years old. Cools evenly, door seals are fine, and the shelves are all there. A couple of scuffs on the side. Buyer arranges the move.",
    city: "Kolkata",
    area: "Ballygunge",
    images: ["/photos/fridge.jpg"],
    sellerId: "s_leela",
    createdAt: ago(7),
    status: "active",
    views: 155,
  },
  {
    id: "ad_washer",
    title: "Washer and dryer pair, front load",
    price: 24000,
    kind: "sale",
    negotiable: true,
    category: "appliances",
    condition: "good",
    description:
      "Stacked washer and dryer, both working. Moving abroad next month so they have to go. See them running in Satellite.",
    city: "Ahmedabad",
    area: "Satellite",
    images: ["/photos/washer.jpg"],
    sellerId: "s_neel",
    createdAt: ago(2, 2),
    status: "active",
    views: 129,
  },
  {
    id: "ad_cycle",
    title: "City bicycle, 21 speed",
    price: 7800,
    kind: "sale",
    negotiable: true,
    category: "sports",
    condition: "good",
    description:
      "Aluminium frame, 21 gears, and new brake pads. A few scratches on the fork. Helmet not included. Navrangpura pickup.",
    city: "Ahmedabad",
    area: "Navrangpura",
    images: ["/photos/cycle.jpg"],
    sellerId: "s_neel",
    createdAt: ago(9),
    status: "active",
    views: 72,
  },
  {
    id: "ad_guitar",
    title: "Acoustic guitar with soft case",
    price: 6500,
    kind: "sale",
    negotiable: true,
    category: "hobbies",
    condition: "good",
    description:
      "Plays cleanly, no cracks, strings changed recently. Soft case and a spare set of strings. Beginner-friendly. Deccan meetup.",
    city: "Pune",
    area: "Deccan",
    images: ["/photos/guitar2.jpg"],
    sellerId: "s_rohan",
    createdAt: ago(3, 2),
    status: "active",
    views: 83,
  },
  {
    id: "ad_books",
    title: "Shelf lot, 24 paperbacks",
    price: 900,
    kind: "sale",
    negotiable: false,
    category: "hobbies",
    condition: "good",
    description:
      "Novels and a few essays. Pages are clean, a couple of spines are sunned. Selling as one lot only. Panampilly Nagar.",
    city: "Kochi",
    area: "Panampilly Nagar",
    images: ["/photos/books.jpg"],
    sellerId: "s_dev",
    createdAt: ago(11),
    status: "active",
    views: 29,
  },
  {
    id: "ad_job1",
    title: "Store associate, weekday evenings",
    price: 18000,
    kind: "job",
    negotiable: false,
    category: "jobs",
    condition: null,
    description:
      "Counter and floor help at a Bandra shop. Five evenings a week. Bring an ID when you come to talk. Pay is monthly, in person.",
    city: "Mumbai",
    area: "Bandra West",
    images: [],
    sellerId: "s_neha",
    createdAt: ago(0, 5),
    status: "active",
    views: 210,
  },
  {
    id: "ad_job2",
    title: "Delivery partner, own two-wheeler",
    price: 22000,
    kind: "job",
    negotiable: false,
    category: "jobs",
    condition: null,
    description:
      "Local drops inside Dwarka. You need a working two-wheeler, a licence, and a phone. Fuel is extra. Weekly payout.",
    city: "Delhi",
    area: "Dwarka",
    images: [],
    sellerId: "s_vikram",
    createdAt: ago(2, 9),
    status: "active",
    views: 268,
  },
];

export const SEED_THREADS: Thread[] = [
  {
    id: "th_phone",
    listingId: "ad_phone",
    sellerId: "s_aisha",
    unread: 1,
    messages: [
      {
        id: "m1",
        from: "me",
        text: "Is the graphite phone still available?",
        at: ago(0, 5),
      },
      {
        id: "m2",
        from: "them",
        text: "Yes. Battery health is fine and I can meet in Bandra this evening.",
        at: ago(0, 4),
      },
    ],
  },
  {
    id: "th_car",
    listingId: "ad_car",
    sellerId: "s_rohan",
    unread: 0,
    messages: [
      {
        id: "m3",
        from: "me",
        text: "Can I test drive the sedan on Sunday?",
        at: ago(1, 8),
      },
      {
        id: "m4",
        from: "them",
        text: "Sunday morning works. I'll be in Kothrud from 10.",
        at: ago(1, 7),
      },
    ],
  },
  {
    id: "th_sofa",
    listingId: "ad_sofa",
    sellerId: "s_imran",
    unread: 0,
    messages: [
      {
        id: "m5",
        from: "me",
        text: "Would you take ₹12,000 for the sofa if I collect it tomorrow?",
        at: ago(1, 3),
      },
      {
        id: "m6",
        from: "them",
        text: "₹13,500 if you can pick it up from Andheri East.",
        at: ago(1, 2),
      },
    ],
  },
];

const SYNONYMS: Record<string, string[]> = {
  phone: ["smartphone", "mobile", "mobiles", "sim"],
  mobile: ["smartphone", "phone", "mobiles"],
  bike: ["motorcycle", "bicycle", "cycle"],
  mac: ["laptop", "computer"],
  laptop: ["memory", "electronics", "computer"],
  house: ["flat", "bhk", "villa", "property", "apartment"],
  flat: ["bhk", "apartment", "property", "rent"],
  couch: ["sofa", "furniture"],
  audio: ["speaker", "headphones"],
};

export function categoryLabel(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? "Category";
}

export function conditionLabel(id: Condition | null) {
  if (!id) return "";
  return CONDITIONS.find((c) => c.id === id)?.label ?? id;
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactInr(amount: number) {
  if (amount >= 10_000_000) return `₹${(amount / 10_000_000).toFixed(2).replace(/\.00$/, "")} Cr`;
  if (amount >= 100_000) return `₹${(amount / 100_000).toFixed(2).replace(/\.00$/, "")} L`;
  return formatInr(amount);
}

export function formatPrice(listing: Pick<Listing, "price" | "kind">) {
  const base = formatInr(listing.price);
  if (listing.kind === "rent" || listing.kind === "job") return `${base}/mo`;
  return base;
}

export function postedAgo(ts: number) {
  const days = Math.floor((Date.now() - ts) / DAY);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 14) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

export function clockTime(ts: number) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  }).format(ts);
}

export type ListingQuery = {
  q?: string;
  category?: string | null;
  city?: string | null;
  condition?: Condition | null;
  min?: number | null;
  max?: number | null;
  sort?: SortKey;
  status?: "active" | "sold" | "any";
  sellerId?: string;
  ids?: string[];
  verifiedOnly?: boolean;
  featuredOnly?: boolean;
  negotiableOnly?: boolean;
};

export function queryListings(listings: Listing[], query: ListingQuery) {
  const text = query.q?.trim().toLowerCase() ?? "";
  const tokens = text ? text.split(/\s+/).filter(Boolean) : [];
  const status = query.status ?? "active";
  const filtered = listings.filter((listing) => {
    if (status !== "any" && listing.status !== status) return false;
    if (query.sellerId && listing.sellerId !== query.sellerId) return false;
    if (query.ids && !query.ids.includes(listing.id)) return false;
    if (query.category && listing.category !== query.category) return false;
    if (query.city && query.city !== ALL_CITY && listing.city !== query.city) return false;
    if (query.condition && listing.condition !== query.condition) return false;
    if (query.min != null && listing.price < query.min) return false;
    if (query.max != null && listing.price > query.max) return false;
    if (query.verifiedOnly && !listing.verifiedByAgency) return false;
    if (query.featuredOnly && !listing.featured) return false;
    if (query.negotiableOnly && !listing.negotiable) return false;
    if (tokens.length > 0) {
      const hay =
        `${listing.title} ${listing.description} ${listing.area} ${listing.city} ${categoryLabel(listing.category)}`.toLowerCase();
      const matchedAll = tokens.every((tok) => {
        if (hay.includes(tok)) return true;
        const syns = SYNONYMS[tok];
        return syns ? syns.some((s) => hay.includes(s)) : false;
      });
      if (!matchedAll) return false;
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

export function sellerFor(id: string, profile: Profile): Seller {
  if (id === "me") {
    return {
      id: "me",
      name: profile.name || "You",
      since: "2026",
      phone: profile.phone,
    };
  }
  return (
    SELLERS[id] ?? {
      id,
      name: "Seller",
      since: "2024",
      phone: "",
    }
  );
}

export function replyFor(text: string, listing: Listing) {
  const t = text.toLowerCase();
  if (t.includes("available") || t.includes("still")) {
    return "Yes, it's still available.";
  }
  if (t.includes("offer") || t.includes("price") || t.includes("last") || t.includes("₹") || t.includes("rs")) {
    return listing.negotiable
      ? "I can be a little flexible if you can pick it up soon."
      : "The price is firm, but you're welcome to come see it.";
  }
  if (t.includes("meet") || t.includes("where") || t.includes("visit") || t.includes("come") || t.includes("drive")) {
    return `I'm around ${listing.area}. Evenings after 6 work best.`;
  }
  if (t.includes("photo") || t.includes("picture") || t.includes("pic")) {
    return "The photos on the ad are current. I can show details when we meet.";
  }
  if (listing.kind === "job") {
    return "Thanks for writing. Come by with an ID and we can talk through the shift.";
  }
  return "Thanks for the message. The ad is still up — tell me when you'd like to see it.";
}

export const BUYER_NAMES = ["Arjun Patel", "Sana Khan", "Rahul Verma", "Priya Nair", "Karan Gill", "Ishita Bose"];

export function inquiryFor(listing: Listing) {
  if (listing.kind === "job") {
    return `Hi, I'm interested in the ${listing.title} role. Can I come by ${listing.area} tomorrow?`;
  }
  if (listing.kind === "rent") {
    return `Is the place in ${listing.area} still open? We can visit this week.`;
  }
  return `Hi, is ${listing.title} still available? I can pick it up from ${listing.area}.`;
}

export function buyerFollowUp(text: string, listing: Listing) {
  const t = text.toLowerCase();
  if (t.includes("sold") || t.includes("gone") || t.startsWith("no")) {
    return "Thanks for letting me know. I'll keep looking.";
  }
  if (t.includes("firm") || t.includes("₹") || t.includes("rs") || /\d/.test(text)) {
    return listing.negotiable
      ? "If I can collect it today, would you meet in the middle?"
      : "Understood. I can still come and see it.";
  }
  if (t.includes("evening") || t.includes("today") || t.includes("tomorrow") || t.includes("meet")) {
    return `Evening works. I'll be in ${listing.area}.`;
  }
  return `Thanks. Is this evening alright for a look in ${listing.area}?`;
}

/* ──────────────────────── REAL ESTATE VERTICAL ──────────────────────── */

export type PropertyType = "residential" | "commercial" | "land";
export type PropertyIntent = "buy" | "rent" | "lease";
export type Furnishing = "furnished" | "semi-furnished" | "unfurnished" | "na";

export type Broker = {
  id: string;
  name: string;
  agencyName: string;
  city: string;
  since: string;
  rating: number;
  closedDeals: number;
  phone: string;
  reraReg: string;
  verified: boolean;
  bio: string;
};

export type Property = {
  id: string;
  title: string;
  type: PropertyType;
  intent: PropertyIntent;
  price: number;
  areaSqFt: number;
  bedrooms: number | null;
  bathrooms: number | null;
  furnishing: Furnishing;
  city: string;
  locality: string;
  mapX: number;
  mapY: number;
  reraId: string;
  verified: boolean;
  featured: boolean;
  brokerId: string;
  images: string[];
  amenities: string[];
  description: string;
  createdAt: number;
  status: "available" | "reserved" | "closed";
};

export type SiteVisit = {
  id: string;
  propertyId: string;
  propertyTitle: string;
  brokerName: string;
  visitorName: string;
  visitorPhone: string;
  date: string;
  slot: string;
  mode: "in-person" | "video-walkthrough";
  status: "scheduled" | "completed" | "cancelled";
  createdAt: number;
};

export const BROKERS: Record<string, Broker> = {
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
    bio: "Specializes in South & West Mumbai sea-facing residences and verified RERA inventory.",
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
    bio: "Grade-A commercial offices, co-working floors, and long-term corporate leases across Bengaluru.",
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
    bio: "Clear-title NA plots, gated hillside estates, and peri-urban land parcels around Pune & Lonavala.",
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
    bio: "South Delhi builder floors, diplomatic enclave rentals, and retail corner storefronts.",
  },
};

export const SEED_PROPERTIES: Property[] = [
  {
    id: "prop_bandra_sky",
    title: "Skyline Terrace Residence, 3 BHK Sea-View",
    type: "residential",
    intent: "buy",
    price: 42500000,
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
    amenities: ["Private deck", "2 covered parking", "EV charging", "24x7 concierge"],
    description:
      "Corner 3 BHK residence with wrap-around limestone terrace, floor-to-ceiling glazing, and unobstructed Arabian Sea horizon views. Ready for immediate possession.",
    createdAt: ago(0, 4),
    status: "available",
  },
  {
    id: "prop_indiranagar_hub",
    title: "Grade-A Glass Workspace Floor, 4,800 sq.ft",
    type: "commercial",
    intent: "lease",
    price: 385000,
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
    amenities: ["64 workstations", "3 acoustic pods", "100% DG backup", "Metro 300m"],
    description:
      "Plug-and-play sunlit executive floor featuring acoustic baffles, oak collaboration tables, boardroom AV, and dedicated reception.",
    createdAt: ago(1, 2),
    status: "available",
  },
  {
    id: "prop_mulshi_plot",
    title: "Demarcated Hillside NA Villa Plot, 6,200 sq.ft",
    type: "land",
    intent: "buy",
    price: 11800000,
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
    amenities: ["Clear 7/12 extract", "12m paved road", "Underground water & power", "Gated perimeter"],
    description:
      "Collector-sanctioned NA residential plot inside a quiet lakeside enclave 35 minutes from Kothrud. Immediate registration and boundary demarcation complete.",
    createdAt: ago(1, 7),
    status: "available",
  },
  {
    id: "prop_gk2_floor",
    title: "Sunlit 4 BHK Designer Builder Floor",
    type: "residential",
    intent: "rent",
    price: 145000,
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
    amenities: ["Private lift", "Italian marble", "Servant quarter", "Park facing"],
    description:
      "Newly completed second-floor residence overlooking central park. Custom oak joinery, modular kitchen, and dual stilt parking bays.",
    createdAt: ago(2, 5),
    status: "available",
  },
  {
    id: "prop_koramangala_studio",
    title: "Corner Retail & Café Unit, Ground Floor",
    type: "commercial",
    intent: "buy",
    price: 26500000,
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
    amenities: ["28ft glass frontage", "Grease trap ready", "3-phase power", "Valet bay"],
    description:
      "High-footfall corner commercial unit suited for flagship retail, specialty café, or boutique studio. Active occupancy certificate.",
    createdAt: ago(3, 4),
    status: "available",
  },
  {
    id: "prop_adyar_apt",
    title: "East-Facing 2 BHK Garden Apartment",
    type: "residential",
    intent: "rent",
    price: 36000,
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
    amenities: ["Covered parking", "Modular kitchen", "Balcony garden", "Security"],
    description:
      "Quiet tree-lined street, abundant cross ventilation, wardrobes in both bedrooms, and walkable access to Adyar river promenade.",
    createdAt: ago(4, 1),
    status: "available",
  },
  {
    id: "prop_powai_lake",
    title: "Lakeside 3 BHK Loft with Study",
    type: "residential",
    intent: "lease",
    price: 110000,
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
    amenities: ["Clubhouse access", "Home office nook", "High floor", "2 parking slots"],
    description:
      "Corporate-ready lease apartment overlooking Powai Lake, complete with ergonomic study room and full appliance package.",
    createdAt: ago(5),
    status: "available",
  },
  {
    id: "prop_hyderabad_tech_land",
    title: "Commercial Corner Plot near Financial District",
    type: "land",
    intent: "lease",
    price: 290000,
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
    amenities: ["100ft highway frontage", "Commercial zoning", "Long lease 15y", "Boundary wall"],
    description:
      "Prime build-to-suit commercial land parcel along the ORR service corridor, ideal for EV showroom, logistics hub, or modular office.",
    createdAt: ago(6),
    status: "available",
  },
];

export const SEED_SITE_VISITS: SiteVisit[] = [
  {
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
    createdAt: ago(0, 6),
  },
];

export type PropertyQuery = {
  q?: string;
  type?: PropertyType | "";
  intent?: PropertyIntent | "";
  city?: string;
  furnishing?: Furnishing | "";
  minBeds?: number | null;
  maxPrice?: number | null;
  verifiedOnly?: boolean;
};

export function queryProperties(properties: Property[], q: PropertyQuery) {
  const text = q.q?.trim().toLowerCase() ?? "";
  return properties
    .filter((p) => {
      if (q.type && p.type !== q.type) return false;
      if (q.intent && p.intent !== q.intent) return false;
      if (q.city && q.city !== ALL_CITY && p.city !== q.city) return false;
      if (q.furnishing && p.furnishing !== q.furnishing) return false;
      if (q.minBeds && (!p.bedrooms || p.bedrooms < q.minBeds)) return false;
      if (q.maxPrice != null && p.price > q.maxPrice) return false;
      if (q.verifiedOnly && !p.verified) return false;
      if (text) {
        const hay = `${p.title} ${p.locality} ${p.city} ${p.type} ${p.description}`.toLowerCase();
        if (!hay.includes(text)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.createdAt - a.createdAt;
    });
}

export function formatPropertyPrice(p: Pick<Property, "price" | "intent">) {
  const formatted = formatCompactInr(p.price);
  return p.intent === "rent" || p.intent === "lease" ? `${formatted}/mo` : formatted;
}

/* ──────────────────────── FALCON AGENCY VERTICAL ──────────────────────── */

export type PartnerTier = "Associate" | "Certified Inspector" | "City Lead";

export type LocalAgencyProfile = {
  applied: boolean;
  name: string;
  phone: string;
  city: string;
  experience: string;
  status: "none" | "pending" | "approved" | "rejected" | "suspended";
  tier: PartnerTier;
  commissionRate: number;
};

export type AgencyLead = {
  id: string;
  sellerName: string;
  itemTitle: string;
  category: string;
  city: string;
  askingPrice: number;
  estimatedResale: number;
  stage: "sourced" | "inspected" | "valued" | "acquired" | "listed";
  inspectionNotes: string;
  createdAt: number;
};

export type AgencyInventoryItem = {
  id: string;
  title: string;
  category: string;
  city: string;
  acquiredCost: number;
  listPrice: number;
  grade: "A+" | "A" | "B";
  status: "in-stock" | "reserved" | "sold";
  createdAt: number;
};

export type AgencyDeal = {
  id: string;
  title: string;
  direction: "buy" | "sell";
  amount: number;
  commissionRate: number;
  commissionAmount: number;
  status: "submitted" | "accepted" | "completed" | "declined";
  partnerName: string;
  city: string;
  createdAt: number;
};

export type PayoutRequest = {
  id: string;
  partnerName: string;
  amount: number;
  upiOrBank: string;
  status: "pending" | "simulated-paid" | "rejected";
  createdAt: number;
};

export const SEED_LOCAL_AGENCY: LocalAgencyProfile = {
  applied: true,
  name: "Riya Sen",
  phone: "+91 90000 10001",
  city: "Mumbai",
  experience: "3 years sourcing pre-owned Apple devices, mirrorless cameras, and home furnishings across Bandra & Andheri.",
  status: "approved",
  tier: "Certified Inspector",
  commissionRate: 6,
};

export const SEED_AGENCY_LEADS: AgencyLead[] = [
  {
    id: "lead_1",
    sellerName: "Kunal Deshpande",
    itemTitle: "MacBook Pro 14 M3, 18 GB",
    category: "electronics",
    city: "Mumbai",
    askingPrice: 108000,
    estimatedResale: 124000,
    stage: "inspected",
    inspectionNotes: "Battery cycle count 42, zero dead pixels, original 70W MagSafe charger verified.",
    createdAt: ago(0, 4),
  },
  {
    id: "lead_2",
    sellerName: "Sana Sheikh",
    itemTitle: "Sony A7 IV Body + 28-70mm",
    category: "electronics",
    city: "Mumbai",
    askingPrice: 142000,
    estimatedResale: 162000,
    stage: "valued",
    inspectionNotes: "Shutter count 8,400, clean sensor, original invoice & dual batteries present.",
    createdAt: ago(1, 3),
  },
  {
    id: "lead_3",
    sellerName: "Harshvardhan Nair",
    itemTitle: "Royal Enfield Interceptor 650 (2023)",
    category: "vehicles",
    city: "Pune",
    askingPrice: 245000,
    estimatedResale: 278000,
    stage: "sourced",
    inspectionNotes: "Scheduled physical inspection & RC verification in Kothrud.",
    createdAt: ago(2),
  },
];

export const SEED_AGENCY_INVENTORY: AgencyInventoryItem[] = [
  {
    id: "inv_1",
    title: "iPhone 15 Pro 256 GB, Natural Titanium",
    category: "mobiles",
    city: "Mumbai",
    acquiredCost: 76000,
    listPrice: 86500,
    grade: "A+",
    status: "in-stock",
    createdAt: ago(1),
  },
  {
    id: "inv_2",
    title: "Herman Miller Aeron Size B",
    category: "furniture",
    city: "Bengaluru",
    acquiredCost: 44000,
    listPrice: 54900,
    grade: "A",
    status: "reserved",
    createdAt: ago(3),
  },
  {
    id: "inv_3",
    title: "Fujifilm X-T5 Mirrorless Body",
    category: "electronics",
    city: "Mumbai",
    acquiredCost: 92000,
    listPrice: 106000,
    grade: "A+",
    status: "sold",
    createdAt: ago(6),
  },
];

export const SEED_AGENCY_DEALS: AgencyDeal[] = [
  {
    id: "deal_1",
    title: "Fujifilm X-T5 Mirrorless Body (Verified Resale)",
    direction: "sell",
    amount: 106000,
    commissionRate: 6,
    commissionAmount: 6360,
    status: "completed",
    partnerName: "Riya Sen",
    city: "Mumbai",
    createdAt: ago(5),
  },
  {
    id: "deal_2",
    title: "iPhone 15 Pro 256 GB — Direct Seller Acquisition",
    direction: "buy",
    amount: 76000,
    commissionRate: 6,
    commissionAmount: 4560,
    status: "accepted",
    partnerName: "Riya Sen",
    city: "Mumbai",
    createdAt: ago(2),
  },
  {
    id: "deal_3",
    title: "MacBook Pro 14 M3 — Inspection & Buy Quote",
    direction: "buy",
    amount: 108000,
    commissionRate: 6,
    commissionAmount: 6480,
    status: "submitted",
    partnerName: "Riya Sen",
    city: "Mumbai",
    createdAt: ago(0, 3),
  },
];

export const SEED_PAYOUTS: PayoutRequest[] = [
  {
    id: "pay_1",
    partnerName: "Riya Sen",
    amount: 6360,
    upiOrBank: "riya.sen@okicici (Simulated)",
    status: "simulated-paid",
    createdAt: ago(4),
  },
];

export function estimateValuation(input: {
  category: string;
  condition: Condition;
  ageYears: number;
  basePrice: number;
  commissionRate: number;
}) {
  const conditionFactor: Record<Condition, number> = {
    new: 0.92,
    "like-new": 0.84,
    good: 0.72,
    fair: 0.56,
  };
  const agePenalty = Math.max(0.45, 1 - input.ageYears * 0.09);
  const categoryDemand: Record<string, number> = {
    mobiles: 1.04,
    electronics: 1.02,
    vehicles: 0.98,
    furniture: 0.9,
    appliances: 0.88,
  };
  const demand = categoryDemand[input.category] ?? 0.94;
  const resaleEstimate = Math.max(
    500,
    Math.round((input.basePrice * conditionFactor[input.condition] * agePenalty * demand) / 100) * 100,
  );
  const buyOffer = Math.round((resaleEstimate * 0.84) / 100) * 100;
  const partnerCommission = Math.round((resaleEstimate * input.commissionRate) / 100);
  return { buyOffer, resaleEstimate, partnerCommission };
}

/* ──────────────────────── PREMIUM SERVICES & BILLING ──────────────────────── */

export type PlanId = "elite-buyer" | "elite-seller" | "business-pro" | "developer-pack" | "featured-boost";

export type PremiumPlan = {
  id: PlanId;
  name: string;
  audience: string;
  price: number;
  cadence: string;
  kind: "subscription" | "boost";
  limits: { label: string; value: string }[];
  features: string[];
};

export type CartItem = {
  id: string;
  planId: PlanId;
  title: string;
  unitPrice: number;
  qty: number;
  targetListingId?: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  total: number;
  paymentMethod: "Simulated UPI" | "Simulated Card" | "Agency Credit";
  status: "simulated-paid";
  createdAt: number;
};

export type ActiveSubscription = {
  id: string;
  planId: PlanId;
  name: string;
  price: number;
  cadence: string;
  status: "active" | "cancelled";
  renewsOn: string;
  subscriberName: string;
};

export const PREMIUM_PLANS: PremiumPlan[] = [
  {
    id: "elite-buyer",
    name: "Elite Buyer",
    audience: "For high-intent buyers & property seekers",
    price: 999,
    cadence: "per month",
    kind: "subscription",
    limits: [
      { label: "Priority inspections", value: "Unlimited" },
      { label: "Platform convenience fee", value: "₹0" },
      { label: "Early listing alerts", value: "30 min head start" },
    ],
    features: [
      "Direct broker & verified seller phone unlock",
      "Priority real estate site visit slots",
      "Agency inspection report access on electronics & vehicles",
    ],
  },
  {
    id: "elite-seller",
    name: "Elite Seller",
    audience: "For power individuals & collectors",
    price: 1499,
    cadence: "per month",
    kind: "subscription",
    limits: [
      { label: "Featured ad boosts", value: "5 / month" },
      { label: "Active ad slots", value: "15 concurrent" },
      { label: "Search ranking lift", value: "Top-row priority" },
    ],
    features: [
      "Verified Seller badge on every active ad",
      "Auto-bump every 48 hours in local city feeds",
      "Buyer intent insights & view conversion stats",
    ],
  },
  {
    id: "business-pro",
    name: "Business Pro Storefront",
    audience: "For multi-category resellers & dealers",
    price: 4999,
    cadence: "per month",
    kind: "subscription",
    limits: [
      { label: "Active listings", value: "50 concurrent" },
      { label: "Featured slots", value: "15 / month" },
      { label: "City coverage", value: "Up to 5 cities" },
    ],
    features: [
      "Dedicated dealer storefront & verified trust seal",
      "Bulk inventory upload & multi-agent chat routing",
      "Agency sourcing priority for verified stock",
    ],
  },
  {
    id: "developer-pack",
    name: "Real Estate Developer Pack",
    audience: "For brokerages & property developers",
    price: 9999,
    cadence: "per month",
    kind: "subscription",
    limits: [
      { label: "Property listings", value: "Unlimited" },
      { label: "Map pin spotlights", value: "10 / month" },
      { label: "Site visit calendar", value: "Team-wide" },
    ],
    features: [
      "RERA-verified badge & interactive map priority pin",
      "Automated site-visit scheduling & video walkthroughs",
      "Dedicated brokerage profile with closed-deal ledger",
    ],
  },
];

export const FEATURED_BOOST_PRODUCT: PremiumPlan = {
  id: "featured-boost",
  name: "Featured Listing Boost (14 Days)",
  audience: "Single listing visibility boost",
  price: 299,
  cadence: "one-time",
  kind: "boost",
  limits: [
    { label: "Duration", value: "14 days" },
    { label: "Placement", value: "Featured strip + Top search" },
  ],
  features: ["Pins your ad in the Featured strip and top of category search."],
};

export const SEED_ORDERS: Order[] = [
  {
    id: "ORD-2026-1041",
    items: [
      {
        id: "ci_seed_1",
        planId: "elite-buyer",
        title: "Elite Buyer Membership",
        unitPrice: 999,
        qty: 1,
      },
    ],
    subtotal: 999,
    gst: 180,
    total: 1179,
    paymentMethod: "Simulated UPI",
    status: "simulated-paid",
    createdAt: ago(5),
  },
];

export const SEED_SUBSCRIPTIONS: ActiveSubscription[] = [
  {
    id: "sub_1",
    planId: "elite-buyer",
    name: "Elite Buyer",
    price: 999,
    cadence: "per month",
    status: "active",
    renewsOn: "2027-01-05",
    subscriberName: "Riya Sen",
  },
];

/* ──────────────────────── SUPER ADMIN CONSOLE ──────────────────────── */

export type AdminUserRecord = {
  id: string;
  name: string;
  email: string;
  city: string;
  role: "member" | "partner" | "broker" | "admin";
  tier: "Standard" | "Elite Buyer" | "Elite Seller" | "Business Pro";
  verified: boolean;
  status: "active" | "suspended";
  joinedYear: string;
};

export type PlatformSettings = {
  commissionPercent: number;
  featuredFeeInr: number;
  siteVisitDepositInr: number;
  autoApprovePrototypeAds: boolean;
  maintenanceBanner: string;
};

export const SEED_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: "u_riya",
    name: "Riya Sen",
    email: "riya.sen@falcon.demo",
    city: "Mumbai",
    role: "partner",
    tier: "Elite Buyer",
    verified: true,
    status: "active",
    joinedYear: "2026",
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
    joinedYear: "2021",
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
    joinedYear: "2018",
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
    joinedYear: "2018",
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
    joinedYear: "2020",
  },
];

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  commissionPercent: 6,
  featuredFeeInr: 299,
  siteVisitDepositInr: 0,
  autoApprovePrototypeAds: true,
  maintenanceBanner: "",
};
