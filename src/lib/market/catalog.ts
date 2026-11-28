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
const ANCHOR = Date.UTC(2026, 10, 28, 3, 30, 0);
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
};

export function queryListings(listings: Listing[], query: ListingQuery) {
  const text = query.q?.trim().toLowerCase() ?? "";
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
    if (text) {
      const hay = `${listing.title} ${listing.description} ${listing.area} ${listing.city} ${categoryLabel(listing.category)}`.toLowerCase();
      if (!hay.includes(text)) return false;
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
