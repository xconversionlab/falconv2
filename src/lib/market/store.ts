import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  BUYER_NAMES,
  DEFAULT_PROFILE,
  SEED_LISTINGS,
  SEED_THREADS,
  inquiryFor,
  type ChatMessage,
  type Listing,
  type Profile,
  type Thread,
} from "@/lib/market/catalog";

type Draft = Omit<Listing, "id" | "sellerId" | "createdAt" | "status" | "views">;

type MarketState = {
  listings: Listing[];
  threads: Thread[];
  saved: string[];
  reported: string[];
  city: string;
  profile: Profile;
  recent: string[];
  locationOpen: boolean;
  setCity: (city: string) => void;
  setLocationOpen: (open: boolean) => void;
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
});

export const useMarket = create<MarketState>()(
  persist(
    (set, get) => ({
      ...fresh(),
      setCity: (city) => set({ city }),
      setLocationOpen: (locationOpen) => set({ locationOpen }),
      toggleSaved: (id) =>
        set((state) => ({
          saved: state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [id, ...state.saved],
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
          listings: state.listings.map((listing) => (listing.id === id ? { ...listing, ...patch } : listing)),
        })),
      setStatus: (id, status) =>
        set((state) => ({
          listings: state.listings.map((listing) => (listing.id === id ? { ...listing, status } : listing)),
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
        const listing = get().listings.find((item) => item.id === listingId && item.sellerId === "me");
        if (!listing || listing.status !== "active") return null;
        const existing = get().threads.find((thread) => thread.listingId === listingId && thread.peerName);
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
          threads: state.threads.map((thread) => (thread.id === threadId ? { ...thread, unread: 0 } : thread)),
        })),
      setProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch } })),
      pushRecent: (q) => {
        const text = q.trim();
        if (text.length < 2) return;
        set((state) => ({
          recent: [text, ...state.recent.filter((item) => item.toLowerCase() !== text.toLowerCase())].slice(0, 6),
        }));
      },
      reset: () => set(fresh()),
    }),
    {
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
        recent: state.recent,
      }),
    },
  ),
);

export function unreadTotal(threads: Thread[]) {
  return threads.reduce((sum, thread) => sum + thread.unread, 0);
}
