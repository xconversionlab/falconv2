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
  sellerName?: string;
  createdAt: number;
  status: "active" | "sold";
  views: number;
  featured?: boolean;
  featuredUntil?: string;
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
  listingTitle?: string;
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

export const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.6139, lng: 77.209 },
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
  Jaipur: { lat: 26.9124, lng: 75.7873 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714 },
  Lucknow: { lat: 26.8467, lng: 80.9462 },
  Kochi: { lat: 9.9312, lng: 76.2673 },
  Chandigarh: { lat: 30.7333, lng: 76.7794 },
};

export function coordsForCity(city: string): { lat: number; lng: number } {
  return CITY_COORDS[city] ?? { lat: 20.5937, lng: 78.9629 };
}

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

export const DEFAULT_PROFILE: Profile = {
  name: "",
  phone: "",
  city: "Mumbai",
  area: "",
};

const DAY = 86_400_000;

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

/* ──────────────────────── REAL ESTATE VERTICAL ──────────────────────── */

export type PropertyType = "residential" | "commercial" | "land";
export type LandSubtype = "plot" | "agricultural";
export type PropertyIntent = "buy" | "sell" | "rent" | "lease";
export type Furnishing = "furnished" | "semi-furnished" | "unfurnished" | "na";
export type OwnershipType = "freehold" | "leasehold" | "power-of-attorney" | "cooperative";

export type Property = {
  id: string;
  ownerUserId: string;
  title: string;
  type: PropertyType;
  landSubtype: LandSubtype | null;
  intent: PropertyIntent;
  price: number;
  areaSqFt: number;
  bedrooms: number | null;
  bathrooms: number | null;
  furnishing: Furnishing;
  ownershipType: OwnershipType;
  city: string;
  locality: string;
  lat: number;
  lng: number;
  reraId: string;
  verified: boolean;
  featured: boolean;
  featuredUntil?: string;
  brokerName: string;
  brokerPhone: string;
  brokerAgency: string;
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

export type PropertyQuery = {
  q?: string;
  type?: PropertyType | "";
  landSubtype?: LandSubtype | "";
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
      if (q.landSubtype && p.landSubtype !== q.landSubtype) return false;
      if (q.intent && p.intent !== q.intent) return false;
      if (q.city && q.city !== ALL_CITY && p.city !== q.city) return false;
      if (q.furnishing && p.furnishing !== q.furnishing) return false;
      if (q.minBeds && (!p.bedrooms || p.bedrooms < q.minBeds)) return false;
      if (q.maxPrice != null && p.price > q.maxPrice) return false;
      if (q.verifiedOnly && !p.verified) return false;
      if (text) {
        const hay =
          `${p.title} ${p.locality} ${p.city} ${p.type} ${p.landSubtype ?? ""} ${p.reraId} ${p.brokerName} ${p.description}`.toLowerCase();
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

export type PlanId =
  | "elite-buyer"
  | "elite-seller"
  | "business-pro"
  | "developer-pack"
  | "featured-boost";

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
  features: ["Pins your ad in the Featured strip and top of category search for 14 days."],
};

export type PlatformSettings = {
  commissionPercent: number;
  featuredFeeInr: number;
  siteVisitDepositInr: number;
  autoApproveAds: boolean;
  maintenanceBanner: string;
};

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  commissionPercent: 6,
  featuredFeeInr: 299,
  siteVisitDepositInr: 0,
  autoApproveAds: false,
  maintenanceBanner: "",
};
