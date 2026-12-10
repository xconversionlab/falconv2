import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  DEFAULT_PLATFORM_SETTINGS,
  DEFAULT_PROFILE,
  type ActiveSubscription,
  type CartItem,
  type Listing,
  type Order,
  type PlatformSettings,
  type Profile,
  type Property,
  type SiteVisit,
  type Thread,
} from "@/lib/market/catalog";
import {
  DEMO_LISTINGS,
  DEMO_MODE,
  DEMO_ORDERS,
  DEMO_PROPERTIES,
  DEMO_SUBSCRIPTIONS,
  DEMO_THREADS,
  DEMO_VISITS,
} from "@/lib/market/demo";
import { getViewerContext, listMarketplaceListings, saveLanguageServer } from "@/lib/market/marketplace-api";
import { getPremiumStateServer } from "@/lib/market/premium-api";
import { listPropertiesServer } from "@/lib/market/realestate-api";

export type ViewerSummary = {
  loaded: boolean;
  signedIn: boolean;
  userId: string | null;
  isAdmin: boolean;
  tier: string;
  verified: boolean;
  unreadCount: number;
  cartCount: number;
};

type MarketState = {
  // UI preferences (safe device persistence)
  city: string;
  locationOpen: boolean;
  language: "en" | "hi";
  recent: string[];

  // Server-authoritative hydrated data
  hydrating: boolean;
  viewer: ViewerSummary;
  profile: Profile;
  platformSettings: PlatformSettings;
  listings: Listing[];
  saved: string[];
  reported: string[];
  threads: Thread[];
  properties: Property[];
  savedProperties: string[];
  siteVisits: SiteVisit[];
  cart: CartItem[];
  orders: Order[];
  subscriptions: ActiveSubscription[];

  // Client UI preference setters
  setCity: (city: string) => void;
  setLocationOpen: (open: boolean) => void;
  setLanguage: (lang: "en" | "hi") => Promise<void>;
  pushRecent: (q: string) => void;
  setProfile: (patch: Partial<Profile>) => void;

  // Server sync orchestrators
  hydratePlatform: () => Promise<void>;
  refreshMarketplace: () => Promise<void>;
  refreshProperties: () => Promise<void>;
  refreshPremium: () => Promise<void>;
  markReportedLocal: (id: string) => void;
  bumpViewsLocal: (id: string) => void;
};

const emptyState = {
  city: "Mumbai",
  locationOpen: false,
  language: "en" as const,
  recent: [] as string[],
  hydrating: false,
  viewer: {
    loaded: false,
    signedIn: false,
    userId: null,
    isAdmin: false,
    tier: "Standard",
    verified: false,
    unreadCount: 0,
    cartCount: 0,
  },
  profile: DEFAULT_PROFILE,
  platformSettings: DEFAULT_PLATFORM_SETTINGS,
  listings: DEMO_MODE ? DEMO_LISTINGS : ([] as Listing[]),
  saved: [] as string[],
  reported: [] as string[],
  threads: DEMO_MODE ? DEMO_THREADS : ([] as Thread[]),
  properties: DEMO_MODE ? DEMO_PROPERTIES : ([] as Property[]),
  savedProperties: [] as string[],
  siteVisits: DEMO_MODE ? DEMO_VISITS : ([] as SiteVisit[]),
  cart: [] as CartItem[],
  orders: DEMO_MODE ? DEMO_ORDERS : ([] as Order[]),
  subscriptions: DEMO_MODE ? DEMO_SUBSCRIPTIONS : ([] as ActiveSubscription[]),
};

let hydrationVersion = 0;

export const useMarket = create<MarketState>()(
  persist(
    (set, get) => ({
      ...emptyState,

      setCity: (city) => set({ city }),
      setLocationOpen: (locationOpen) => set({ locationOpen }),
      setLanguage: async (language) => {
        set({ language });
        if (get().viewer.userId) {
          await saveLanguageServer({ data: { language } }).catch(() => undefined);
        }
      },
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
      setProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch } })),
      markReportedLocal: (id) =>
        set((state) => ({
          reported: state.reported.includes(id) ? state.reported : [...state.reported, id],
        })),
      bumpViewsLocal: (id) =>
        set((state) => ({
          listings: state.listings.map((l) => (l.id === id ? { ...l, views: l.views + 1 } : l)),
        })),

      refreshMarketplace: async () => {
        try {
          const res = await listMarketplaceListings();
          const listings =
            res.listings.length === 0 && DEMO_MODE ? DEMO_LISTINGS : res.listings;
          set({ listings, saved: res.savedIds });
        } catch {
          if (DEMO_MODE && get().listings.length === 0) {
            set({ listings: DEMO_LISTINGS });
          }
        }
      },

      refreshProperties: async () => {
        try {
          const res = await listPropertiesServer();
          const properties =
            res.properties.length === 0 && DEMO_MODE ? DEMO_PROPERTIES : res.properties;
          set({
            properties,
            savedProperties: res.savedPropertyIds,
            siteVisits: res.visits,
          });
        } catch {
          if (DEMO_MODE && get().properties.length === 0) {
            set({ properties: DEMO_PROPERTIES });
          }
        }
      },

      refreshPremium: async () => {
        try {
          const res = await getPremiumStateServer();
          set({
            cart: res.cart,
            orders: res.orders,
            subscriptions: res.subscriptions,
            viewer: {
              ...get().viewer,
              cartCount: res.cart.reduce((s, i) => s + i.qty, 0),
            },
          });
        } catch {
          // Keep current state when signed out or offline
        }
      },

      hydratePlatform: async () => {
        const version = ++hydrationVersion;
        set({ hydrating: true });
        try {
          const [vc, marketRes, propRes, premRes] = await Promise.allSettled([
            getViewerContext(),
            listMarketplaceListings(),
            listPropertiesServer(),
            getPremiumStateServer(),
          ]);

          if (version !== hydrationVersion) return;

          if (vc.status === "fulfilled") {
            const v = vc.value;
            set((state) => ({
              platformSettings: v.settings,
              language: v.profile?.language ?? state.language,
              profile: v.profile
                ? {
                    name: v.profile.name,
                    phone: v.profile.phone,
                    city: v.profile.city || state.city,
                    area: v.profile.area,
                  }
                : DEFAULT_PROFILE,
              ...(v.userId !== state.viewer.userId ? { saved: [], reported: [], threads: [], savedProperties: [], siteVisits: [], cart: [], orders: [], subscriptions: [] } : {}),
              viewer: {
                loaded: true,
                signedIn: v.signedIn,
                userId: v.userId,
                isAdmin: v.isAdmin,
                tier: v.profile?.tier ?? "Standard",
                verified: v.profile?.verified ?? false,
                unreadCount: v.unreadCount,
                cartCount: v.cartCount,
              },
            }));
          } else {
            set((state) => ({
              viewer: { ...emptyState.viewer, loaded: true },
              profile: DEFAULT_PROFILE, saved: [], reported: [], threads: [], savedProperties: [], siteVisits: [], cart: [], orders: [], subscriptions: [],
            }));
          }

          if (marketRes.status === "fulfilled") {
            const listings =
              marketRes.value.listings.length === 0 && DEMO_MODE
                ? DEMO_LISTINGS
                : marketRes.value.listings;
            set({ listings, saved: marketRes.value.savedIds });
          }

          if (propRes.status === "fulfilled") {
            const properties =
              propRes.value.properties.length === 0 && DEMO_MODE
                ? DEMO_PROPERTIES
                : propRes.value.properties;
            set({
              properties,
              savedProperties: propRes.value.savedPropertyIds,
              siteVisits: propRes.value.visits,
            });
          }

          if (premRes.status === "fulfilled" && vc.status === "fulfilled" && vc.value.userId) {
            set({
              cart: premRes.value.cart,
              orders: premRes.value.orders,
              subscriptions: premRes.value.subscriptions,
            });
          }
        } finally {
          if (version === hydrationVersion) set({ hydrating: false });
        }
      },
    }),
    {
      name: "falcon-ui-prefs-v3",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        city: state.city,
        language: state.language,
        recent: state.recent,
      }),
    },
  ),
);

export function unreadTotal(threads: Thread[], viewerUnread = 0) {
  if (viewerUnread > 0) return viewerUnread;
  return threads.reduce((sum, thread) => sum + thread.unread, 0);
}
