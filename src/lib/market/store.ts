import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  BUYER_NAMES,
  DEFAULT_PLATFORM_SETTINGS,
  DEFAULT_PROFILE,
  FEATURED_BOOST_PRODUCT,
  PREMIUM_PLANS,
  SEED_ADMIN_USERS,
  SEED_AGENCY_DEALS,
  SEED_AGENCY_INVENTORY,
  SEED_AGENCY_LEADS,
  SEED_LISTINGS,
  SEED_LOCAL_AGENCY,
  SEED_ORDERS,
  SEED_PAYOUTS,
  SEED_PROPERTIES,
  SEED_SITE_VISITS,
  SEED_SUBSCRIPTIONS,
  SEED_THREADS,
  inquiryFor,
  type ActiveSubscription,
  type AdminUserRecord,
  type AgencyDeal,
  type AgencyInventoryItem,
  type AgencyLead,
  type CartItem,
  type ChatMessage,
  type Listing,
  type LocalAgencyProfile,
  type Order,
  type PayoutRequest,
  type PlanId,
  type PlatformSettings,
  type Profile,
  type Property,
  type SiteVisit,
  type Thread,
} from "@/lib/market/catalog";

type Draft = Omit<Listing, "id" | "sellerId" | "createdAt" | "status" | "views">;
type PropertyDraft = Omit<Property, "id" | "createdAt" | "status" | "verified" | "featured">;

type MarketState = {
  listings: Listing[];
  threads: Thread[];
  saved: string[];
  reported: string[];
  city: string;
  profile: Profile;
  recent: string[];
  locationOpen: boolean;
  language: "en" | "hi";

  // Real Estate
  properties: Property[];
  savedProperties: string[];
  siteVisits: SiteVisit[];

  // Falcon Agency (prototype local workspace)
  localAgency: LocalAgencyProfile;
  agencyLeads: AgencyLead[];
  agencyInventory: AgencyInventoryItem[];
  agencyDeals: AgencyDeal[];
  payoutRequests: PayoutRequest[];

  // Premium Services & Billing
  cart: CartItem[];
  orders: Order[];
  subscriptions: ActiveSubscription[];

  // Super Admin Console
  adminUsers: AdminUserRecord[];
  platformSettings: PlatformSettings;

  // Marketplace Actions
  setCity: (city: string) => void;
  setLocationOpen: (open: boolean) => void;
  setLanguage: (lang: "en" | "hi") => void;
  toggleSaved: (id: string) => void;
  report: (id: string) => void;
  publish: (draft: Draft) => string;
  updateListing: (id: string, patch: Partial<Draft>) => void;
  setStatus: (id: string, status: Listing["status"]) => void;
  removeListing: (id: string) => void;
  bump: (id: string) => void;
  bumpViews: (id: string) => void;
  ensureThread: (listingId: string) => string | null;
  receiveInquiry: (listingId: string) => string | null;
  sendMessage: (threadId: string, text: string, from: ChatMessage["from"]) => void;
  markRead: (threadId: string) => void;
  setProfile: (patch: Partial<Profile>) => void;
  pushRecent: (q: string) => void;

  // Real Estate Actions
  toggleSavedProperty: (id: string) => void;
  bookSiteVisit: (visit: Omit<SiteVisit, "id" | "status" | "createdAt">) => string;
  updateSiteVisitStatus: (id: string, status: SiteVisit["status"]) => void;
  addProperty: (draft: PropertyDraft) => string;
  togglePropertyVerified: (id: string) => void;
  togglePropertyFeatured: (id: string) => void;
  setPropertyStatus: (id: string, status: Property["status"]) => void;

  // Agency Actions
  applyLocalAgency: (input: { name: string; phone: string; city: string; experience: string }) => void;
  setLocalAgencyStatus: (status: LocalAgencyProfile["status"]) => void;
  setLocalAgencyRate: (rate: number) => void;
  addAgencyLead: (lead: Omit<AgencyLead, "id" | "createdAt">) => void;
  updateLeadStage: (id: string, stage: AgencyLead["stage"]) => void;
  addAgencyInventory: (item: Omit<AgencyInventoryItem, "id" | "createdAt">) => void;
  setInventoryStatus: (id: string, status: AgencyInventoryItem["status"]) => void;
  submitLocalDeal: (deal: { title: string; direction: "buy" | "sell"; amount: number }) => void;
  reviewLocalDeal: (id: string, status: AgencyDeal["status"]) => void;
  requestPayout: (amount: number, upiOrBank: string) => void;
  reviewPayout: (id: string, status: PayoutRequest["status"]) => void;

  // Premium / Cart / Billing Actions
  addToCart: (planId: PlanId, targetListingId?: string) => void;
  updateCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  checkout: (paymentMethod: Order["paymentMethod"]) => Order | null;
  cancelSubscription: (id: string) => void;

  // Admin Actions
  updateUserStatus: (id: string, status: AdminUserRecord["status"]) => void;
  updateUserTier: (id: string, tier: AdminUserRecord["tier"]) => void;
  toggleUserVerified: (id: string) => void;
  toggleListingVerified: (id: string) => void;
  toggleListingFeatured: (id: string) => void;
  toggleListingFlag: (id: string) => void;
  updatePlatformSettings: (patch: Partial<PlatformSettings>) => void;

  reset: () => void;
};

const fresh = () => ({
  listings: SEED_LISTINGS,
  threads: SEED_THREADS,
  saved: [] as string[],
  reported: [] as string[],
  city: "Mumbai",
  profile: DEFAULT_PROFILE,
  recent: [] as string[],
  locationOpen: false,
  language: "en" as const,

  properties: SEED_PROPERTIES,
  savedProperties: ["prop_bandra_sky"] as string[],
  siteVisits: SEED_SITE_VISITS,

  localAgency: SEED_LOCAL_AGENCY,
  agencyLeads: SEED_AGENCY_LEADS,
  agencyInventory: SEED_AGENCY_INVENTORY,
  agencyDeals: SEED_AGENCY_DEALS,
  payoutRequests: SEED_PAYOUTS,

  cart: [] as CartItem[],
  orders: SEED_ORDERS,
  subscriptions: SEED_SUBSCRIPTIONS,

  adminUsers: SEED_ADMIN_USERS,
  platformSettings: DEFAULT_PLATFORM_SETTINGS,
});

export const useMarket = create<MarketState>()(
  persist(
    (set, get) => ({
      ...fresh(),
      setCity: (city) => set({ city }),
      setLocationOpen: (locationOpen) => set({ locationOpen }),
      setLanguage: (language) => set({ language }),
      toggleSaved: (id) =>
        set((state) => ({
          saved: state.saved.includes(id)
            ? state.saved.filter((item) => item !== id)
            : [id, ...state.saved],
        })),
      report: (id) =>
        set((state) => ({
          reported: state.reported.includes(id) ? state.reported : [...state.reported, id],
        })),
      publish: (draft) => {
        const id = `ad_${Date.now().toString(36)}`;
        const listing: Listing = {
          ...draft,
          id,
          sellerId: "me",
          createdAt: Date.now(),
          status: "active",
          views: 0,
        };
        set((state) => ({ listings: [listing, ...state.listings] }));
        return id;
      },
      updateListing: (id, patch) =>
        set((state) => ({
          listings: state.listings.map((listing) =>
            listing.id === id ? { ...listing, ...patch } : listing,
          ),
        })),
      setStatus: (id, status) =>
        set((state) => ({
          listings: state.listings.map((listing) =>
            listing.id === id ? { ...listing, status } : listing,
          ),
        })),
      removeListing: (id) =>
        set((state) => ({
          listings: state.listings.filter((listing) => listing.id !== id),
          saved: state.saved.filter((item) => item !== id),
          threads: state.threads.filter((thread) => thread.listingId !== id),
        })),
      bump: (id) =>
        set((state) => ({
          listings: state.listings.map((listing) =>
            listing.id === id ? { ...listing, createdAt: Date.now() } : listing,
          ),
        })),
      bumpViews: (id) =>
        set((state) => ({
          listings: state.listings.map((listing) =>
            listing.id === id ? { ...listing, views: listing.views + 1 } : listing,
          ),
        })),
      ensureThread: (listingId) => {
        const listing = get().listings.find((item) => item.id === listingId);
        if (!listing || listing.sellerId === "me") return null;
        const existing = get().threads.find((thread) => thread.listingId === listingId);
        if (existing) return existing.id;
        const id = `th_${Date.now().toString(36)}`;
        const thread: Thread = {
          id,
          listingId,
          sellerId: listing.sellerId,
          messages: [],
          unread: 0,
        };
        set((state) => ({ threads: [thread, ...state.threads] }));
        return id;
      },
      receiveInquiry: (listingId) => {
        const listing = get().listings.find(
          (item) => item.id === listingId && item.sellerId === "me",
        );
        if (!listing || listing.status !== "active") return null;
        const existing = get().threads.find(
          (thread) => thread.listingId === listingId && thread.peerName,
        );
        if (existing) return existing.id;
        const taken = new Set(get().threads.map((thread) => thread.peerName).filter(Boolean));
        const peerName = BUYER_NAMES.find((name) => !taken.has(name)) ?? BUYER_NAMES[0];
        const id = `th_${Date.now().toString(36)}`;
        const thread: Thread = {
          id,
          listingId,
          sellerId: "me",
          peerName,
          unread: 1,
          messages: [
            {
              id: `m_${Date.now().toString(36)}b`,
              from: "them",
              text: inquiryFor(listing),
              at: Date.now(),
            },
          ],
        };
        set((state) => ({ threads: [thread, ...state.threads] }));
        return id;
      },
      sendMessage: (threadId, text, from) => {
        const body = text.trim();
        if (!body) return;
        const message: ChatMessage = {
          id: `m_${Date.now().toString(36)}${from === "them" ? "t" : "m"}`,
          from,
          text: body,
          at: Date.now(),
        };
        set((state) => ({
          threads: state.threads.map((thread) =>
            thread.id === threadId
              ? {
                  ...thread,
                  messages: [...thread.messages, message],
                  unread: from === "them" ? thread.unread + 1 : 0,
                }
              : thread,
          ),
        }));
      },
      markRead: (threadId) =>
        set((state) => ({
          threads: state.threads.map((thread) =>
            thread.id === threadId ? { ...thread, unread: 0 } : thread,
          ),
        })),
      setProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch } })),
      pushRecent: (q) => {
        const text = q.trim();
        if (text.length < 2) return;
        set((state) => ({
          recent: [
            text,
            ...state.recent.filter((item) => item.toLowerCase() !== text.toLowerCase()),
          ].slice(0, 6),
        }));
      },

      // Real Estate
      toggleSavedProperty: (id) =>
        set((state) => ({
          savedProperties: state.savedProperties.includes(id)
            ? state.savedProperties.filter((p) => p !== id)
            : [id, ...state.savedProperties],
        })),
      bookSiteVisit: (visit) => {
        const id = `sv_${Date.now().toString(36)}`;
        const record: SiteVisit = {
          ...visit,
          id,
          status: "scheduled",
          createdAt: Date.now(),
        };
        set((state) => ({ siteVisits: [record, ...state.siteVisits] }));
        return id;
      },
      updateSiteVisitStatus: (id, status) =>
        set((state) => ({
          siteVisits: state.siteVisits.map((v) => (v.id === id ? { ...v, status } : v)),
        })),
      addProperty: (draft) => {
        const id = `prop_${Date.now().toString(36)}`;
        const prop: Property = {
          ...draft,
          id,
          verified: false,
          featured: false,
          status: "available",
          createdAt: Date.now(),
        };
        set((state) => ({ properties: [prop, ...state.properties] }));
        return id;
      },
      togglePropertyVerified: (id) =>
        set((state) => ({
          properties: state.properties.map((p) =>
            p.id === id ? { ...p, verified: !p.verified } : p,
          ),
        })),
      togglePropertyFeatured: (id) =>
        set((state) => ({
          properties: state.properties.map((p) =>
            p.id === id ? { ...p, featured: !p.featured } : p,
          ),
        })),
      setPropertyStatus: (id, status) =>
        set((state) => ({
          properties: state.properties.map((p) => (p.id === id ? { ...p, status } : p)),
        })),

      // Agency
      applyLocalAgency: (input) =>
        set((state) => ({
          localAgency: {
            ...state.localAgency,
            applied: true,
            name: input.name,
            phone: input.phone,
            city: input.city,
            experience: input.experience,
            status: "pending",
          },
        })),
      setLocalAgencyStatus: (status) =>
        set((state) => ({
          localAgency: { ...state.localAgency, applied: true, status },
        })),
      setLocalAgencyRate: (commissionRate) =>
        set((state) => ({
          localAgency: { ...state.localAgency, commissionRate },
        })),
      addAgencyLead: (lead) =>
        set((state) => ({
          agencyLeads: [
            { ...lead, id: `lead_${Date.now().toString(36)}`, createdAt: Date.now() },
            ...state.agencyLeads,
          ],
        })),
      updateLeadStage: (id, stage) =>
        set((state) => ({
          agencyLeads: state.agencyLeads.map((l) => (l.id === id ? { ...l, stage } : l)),
        })),
      addAgencyInventory: (item) =>
        set((state) => ({
          agencyInventory: [
            { ...item, id: `inv_${Date.now().toString(36)}`, createdAt: Date.now() },
            ...state.agencyInventory,
          ],
        })),
      setInventoryStatus: (id, status) =>
        set((state) => ({
          agencyInventory: state.agencyInventory.map((i) =>
            i.id === id ? { ...i, status } : i,
          ),
        })),
      submitLocalDeal: (deal) =>
        set((state) => {
          const rate = state.localAgency.commissionRate || state.platformSettings.commissionPercent;
          const next: AgencyDeal = {
            id: `deal_${Date.now().toString(36)}`,
            title: deal.title,
            direction: deal.direction,
            amount: deal.amount,
            commissionRate: rate,
            commissionAmount: Math.round((deal.amount * rate) / 100),
            status: "submitted",
            partnerName: state.localAgency.name || state.profile.name,
            city: state.localAgency.city || state.profile.city,
            createdAt: Date.now(),
          };
          return { agencyDeals: [next, ...state.agencyDeals] };
        }),
      reviewLocalDeal: (id, status) =>
        set((state) => ({
          agencyDeals: state.agencyDeals.map((d) => (d.id === id ? { ...d, status } : d)),
        })),
      requestPayout: (amount, upiOrBank) =>
        set((state) => ({
          payoutRequests: [
            {
              id: `pay_${Date.now().toString(36)}`,
              partnerName: state.localAgency.name || state.profile.name,
              amount,
              upiOrBank,
              status: "pending",
              createdAt: Date.now(),
            },
            ...state.payoutRequests,
          ],
        })),
      reviewPayout: (id, status) =>
        set((state) => ({
          payoutRequests: state.payoutRequests.map((p) => (p.id === id ? { ...p, status } : p)),
        })),

      // Premium / Cart / Billing
      addToCart: (planId, targetListingId) =>
        set((state) => {
          const catalogItem =
            planId === "featured-boost"
              ? FEATURED_BOOST_PRODUCT
              : PREMIUM_PLANS.find((p) => p.id === planId);
          if (!catalogItem) return state;
          const unitPrice =
            planId === "featured-boost" ? state.platformSettings.featuredFeeInr : catalogItem.price;
          const listingTitle = targetListingId
            ? state.listings.find((l) => l.id === targetListingId)?.title ??
              state.properties.find((p) => p.id === targetListingId)?.title
            : undefined;
          const title = listingTitle ? `${catalogItem.name} · ${listingTitle}` : catalogItem.name;
          const existing = state.cart.find(
            (c) => c.planId === planId && c.targetListingId === targetListingId,
          );
          if (existing) {
            return {
              cart: state.cart.map((c) =>
                c.id === existing.id ? { ...c, qty: c.qty + 1 } : c,
              ),
            };
          }
          return {
            cart: [
              ...state.cart,
              {
                id: `ci_${Date.now().toString(36)}`,
                planId,
                title,
                unitPrice,
                qty: 1,
                targetListingId,
              },
            ],
          };
        }),
      updateCartQty: (id, qty) =>
        set((state) => ({
          cart:
            qty <= 0
              ? state.cart.filter((c) => c.id !== id)
              : state.cart.map((c) => (c.id === id ? { ...c, qty } : c)),
        })),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.id !== id),
        })),
      clearCart: () => set({ cart: [] }),
      checkout: (paymentMethod) => {
        const state = get();
        if (!state.cart.length) return null;
        const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
        const gst = Math.round(subtotal * 0.18);
        const total = subtotal + gst;
        const order: Order = {
          id: `ORD-2026-${Math.floor(1050 + Math.random() * 8900)}`,
          items: state.cart,
          subtotal,
          gst,
          total,
          paymentMethod,
          status: "simulated-paid",
          createdAt: Date.now(),
        };

        const newSubs: ActiveSubscription[] = [];
        const boostedListingIds = new Set<string>();
        for (const item of state.cart) {
          if (item.planId === "featured-boost" && item.targetListingId) {
            boostedListingIds.add(item.targetListingId);
          } else {
            const plan = PREMIUM_PLANS.find((p) => p.id === item.planId);
            if (plan && !state.subscriptions.some((s) => s.planId === plan.id && s.status === "active")) {
              newSubs.push({
                id: `sub_${Date.now().toString(36)}_${plan.id}`,
                planId: plan.id,
                name: plan.name,
                price: plan.price,
                cadence: plan.cadence,
                status: "active",
                renewsOn: "2027-01-10",
                subscriberName: state.profile.name,
              });
            }
          }
        }

        set({
          cart: [],
          orders: [order, ...state.orders],
          subscriptions: [...newSubs, ...state.subscriptions],
          listings: state.listings.map((l) =>
            boostedListingIds.has(l.id) ? { ...l, featured: true } : l,
          ),
          properties: state.properties.map((p) =>
            boostedListingIds.has(p.id) ? { ...p, featured: true } : p,
          ),
        });
        return order;
      },
      cancelSubscription: (id) =>
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, status: "cancelled" } : s,
          ),
        })),

      // Admin
      updateUserStatus: (id, status) =>
        set((state) => ({
          adminUsers: state.adminUsers.map((u) => (u.id === id ? { ...u, status } : u)),
        })),
      updateUserTier: (id, tier) =>
        set((state) => ({
          adminUsers: state.adminUsers.map((u) => (u.id === id ? { ...u, tier } : u)),
        })),
      toggleUserVerified: (id) =>
        set((state) => ({
          adminUsers: state.adminUsers.map((u) =>
            u.id === id ? { ...u, verified: !u.verified } : u,
          ),
        })),
      toggleListingVerified: (id) =>
        set((state) => ({
          listings: state.listings.map((l) =>
            l.id === id ? { ...l, verifiedByAgency: !l.verifiedByAgency } : l,
          ),
        })),
      toggleListingFeatured: (id) =>
        set((state) => ({
          listings: state.listings.map((l) =>
            l.id === id ? { ...l, featured: !l.featured } : l,
          ),
        })),
      toggleListingFlag: (id) =>
        set((state) => ({
          listings: state.listings.map((l) => (l.id === id ? { ...l, flagged: !l.flagged } : l)),
        })),
      updatePlatformSettings: (patch) =>
        set((state) => ({
          platformSettings: { ...state.platformSettings, ...patch },
        })),

      reset: () => set(fresh()),
    }),
    {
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
        platformSettings: state.platformSettings,
      }),
    },
  ),
);

export function unreadTotal(threads: Thread[]) {
  return threads.reduce((sum, thread) => sum + thread.unread, 0);
}
