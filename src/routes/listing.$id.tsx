import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, Flag, Heart, MapPin, Phone, Rocket, Share2, Shield, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ListingRow } from "@/components/listing-card";
import { Avatar, BackButton, CategoryIcon, PriceTag, press } from "@/components/widgets";
import {
  categoryLabel,
  conditionLabel,
  formatInr,
  postedAgo,
  queryListings,
  sellerFor,
  type Listing,
} from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/listing/$id")({
  component: ListingPage,
});

function ListingPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const listing = useMarket((state) => state.listings.find((item) => item.id === id));
  const listings = useMarket((state) => state.listings);
  const profile = useMarket((state) => state.profile);
  const saved = useMarket((state) => state.saved.includes(id));
  const reported = useMarket((state) => state.reported.includes(id));
  const featuredFee = useMarket((state) => state.platformSettings.featuredFeeInr);
  const toggleSaved = useMarket((state) => state.toggleSaved);
  const report = useMarket((state) => state.report);
  const bumpViews = useMarket((state) => state.bumpViews);
  const ensureThread = useMarket((state) => state.ensureThread);
  const setStatus = useMarket((state) => state.setStatus);
  const addToCart = useMarket((state) => state.addToCart);
  const [callOpen, setCallOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [offer, setOffer] = useState("");
  const [photo, setPhoto] = useState(0);

  useEffect(() => {
    const key = `falcon-view-${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    bumpViews(id);
  }, [id, bumpViews]);

  if (!listing) {
    return (
      <div className="mx-auto max-w-4xl p-4">
        <BackButton />
        <p className="py-12 text-center text-sm font-semibold text-muted">
          This listing is no longer available on Falcon.
        </p>
      </div>
    );
  }

  const seller = sellerFor(listing.sellerId, profile);
  const mine = listing.sellerId === "me";
  const ads = listings.filter(
    (item) => item.sellerId === listing.sellerId && item.status === "active",
  ).length;
  const similar = queryListings(listings, { category: listing.category })
    .filter((item) => item.id !== listing.id)
    .slice(0, 4);

  const share = async () => {
    const text = `${listing.title} · ${formatInr(listing.price)}`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: listing.title, text, url });
        return;
      } catch {
        return;
      }
    }
    await navigator.clipboard.writeText(`${text}\n${url}`);
    toast("Link copied");
  };

  const openChat = (draft?: string) => {
    const threadId = ensureThread(listing.id);
    if (!threadId) return;
    void navigate({
      to: "/chats/$id",
      params: { id: threadId },
      search: { draft: draft ?? "" },
    });
  };

  const purchaseModule = (
    <div className="space-y-4 rounded-card border border-line bg-surface p-5">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
          <span>{categoryLabel(listing.category)}</span>
          {listing.kind === "rent" ? (
            <>
              <span aria-hidden="true">·</span>
              <span>For rent</span>
            </>
          ) : null}
          {listing.kind === "job" ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Job</span>
            </>
          ) : null}
          {listing.kind === "sale" && listing.condition ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{conditionLabel(listing.condition)}</span>
            </>
          ) : null}
          {listing.verifiedByAgency ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-navy">
                <ShieldCheck className="size-3.5" /> Agency Inspected
              </span>
            </>
          ) : null}
        </div>
        <PriceTag listing={listing} className="mt-2 block text-3xl text-ink" />
        <p className="mt-0.5 text-xs font-medium text-muted">
          {listing.negotiable ? "Negotiable price" : "Fixed price"} ·{" "}
          {listing.status === "sold" ? "Marked sold" : "Available"}
        </p>
        <h1 className="mt-3 text-xl font-bold tracking-tight text-ink">{listing.title}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" />
            {listing.area}, {listing.city}
          </span>
          <span>{postedAgo(listing.createdAt)}</span>
          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
            <Eye className="size-3.5" />
            {listing.views} views
          </span>
        </p>
      </div>

      {mine ? (
        <div className="space-y-2.5 border-t border-line pt-4">
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/sell"
              search={{ edit: listing.id }}
              className={cn(
                press,
                "inline-flex h-11 items-center justify-center rounded-control border border-line text-sm font-semibold",
              )}
            >
              Edit ad
            </Link>
            <button
              type="button"
              className={cn(
                press,
                "h-11 rounded-control bg-navy text-sm font-semibold text-surface",
              )}
              onClick={() => {
                setStatus(listing.id, listing.status === "sold" ? "active" : "sold");
                toast(listing.status === "sold" ? "Ad is live again" : "Marked as sold");
              }}
            >
              {listing.status === "sold" ? "Relist" : "Mark sold"}
            </button>
          </div>
          {!listing.featured ? (
            <button
              type="button"
              onClick={() => {
                addToCart("featured-boost", listing.id);
                toast.success("Featured boost added to cart");
                void navigate({ to: "/account", search: { section: "cart" } });
              }}
              className={cn(
                press,
                "flex h-11 w-full items-center justify-center gap-2 rounded-control border border-brand bg-brand-soft text-sm font-semibold text-navy",
              )}
            >
              <Rocket className="size-4" />
              Boost to Featured ({formatInr(featuredFee)})
            </button>
          ) : (
            <p className="text-center text-xs font-semibold text-brand">
              Currently featured in top search
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-2.5 border-t border-line pt-4">
          {offerOpen ? (
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                const amount = Number(offer);
                if (!Number.isFinite(amount) || amount <= 0) {
                  toast("Enter an amount");
                  return;
                }
                openChat(`I can offer ${formatInr(amount)}. Is that okay?`);
              }}
            >
              <input
                inputMode="numeric"
                value={offer}
                onChange={(event) => setOffer(event.target.value.replace(/[^\d]/g, ""))}
                placeholder="Your offer (₹)"
                className="h-11 min-w-0 flex-1 rounded-control border border-line px-3 text-sm font-semibold outline-none focus:border-navy"
              />
              <button
                type="submit"
                className={cn(
                  press,
                  "h-11 rounded-control bg-brand px-4 text-sm font-semibold text-surface",
                )}
              >
                Send
              </button>
            </form>
          ) : null}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setOfferOpen((open) => !open)}
              className={cn(
                press,
                "h-11 rounded-control border border-line px-3.5 text-sm font-semibold",
              )}
            >
              Offer
            </button>
            <button
              type="button"
              onClick={() => setCallOpen(true)}
              className={cn(press, "grid size-11 place-items-center rounded-control border border-line")}
              aria-label="Call seller"
            >
              <Phone className="size-4.5" />
            </button>
            <button
              type="button"
              onClick={() => openChat()}
              className={cn(
                press,
                "h-11 flex-1 rounded-control bg-navy text-sm font-semibold text-surface",
              )}
            >
              Chat with seller
            </button>
          </div>
        </div>
      )}

      <Link
        to="/seller/$id"
        params={{ id: listing.sellerId }}
        className="flex items-center gap-3 border-t border-line pt-4"
      >
        <Avatar name={seller.name} />
        <div className="min-w-0">
          <p className="text-sm font-bold text-ink">{mine ? "You" : seller.name}</p>
          <p className="text-xs text-muted">
            Member since {seller.since} · {ads} active {ads === 1 ? "ad" : "ads"}
          </p>
        </div>
      </Link>
    </div>
  );

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-6xl px-4 pt-3 pb-24 md:px-6 md:py-6">
        <div className="mb-4 flex items-center justify-between">
          <BackButton />
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Share"
              onClick={() => void share()}
              className={cn(
                press,
                "grid size-11 place-items-center rounded-full border border-line bg-surface",
              )}
            >
              <Share2 className="size-4.5" />
            </button>
            <button
              type="button"
              aria-label={saved ? "Remove from saved" : "Save ad"}
              aria-pressed={saved}
              onClick={() => toggleSaved(listing.id)}
              className={cn(
                press,
                "grid size-11 place-items-center rounded-full border border-line bg-surface",
              )}
            >
              <Heart className={cn("size-4.5", saved && "fill-navy text-navy")} />
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Gallery listing={listing} photo={photo} setPhoto={setPhoto} />
            <div className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-sm font-bold text-ink">Item description</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/90">{listing.description}</p>
            </div>
            <div className="rounded-card border border-line bg-brand-soft/60 p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-navy">
                <Shield className="size-4" /> Falcon Safe-Trade Guidelines
              </p>
              <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink/80">
                <li>Meet in a public location and verify item condition before paying.</li>
                <li>Never share OTPs, bank PINs, or advance transfers to unknown accounts.</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                if (reported) return;
                report(listing.id);
                toast("Report recorded for review");
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink"
            >
              <Flag className="size-3.5" />
              {reported ? "Reported for moderation" : "Report this listing"}
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-20">{purchaseModule}</div>
          </div>
        </div>

        {similar.length ? (
          <section className="mt-10">
            <h2 className="mb-3 text-base font-bold text-ink">Similar listings</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {similar.map((item) => (
                <ListingRow key={item.id} listing={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {callOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs md:items-center">
          <div className="w-full max-w-md rounded-t-card bg-surface p-5 shadow-sheet md:rounded-card">
            <p className="text-xs font-semibold text-muted">{seller.name}</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">
              {seller.phone || "No number listed"}
            </p>
            <p className="mt-1 text-xs text-muted">
              Simulated prototype contact line. Use in-app chat for instant replies.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                className={cn(
                  press,
                  "h-11 flex-1 rounded-control border border-line text-sm font-semibold",
                )}
                onClick={() => {
                  if (!seller.phone) return;
                  void navigator.clipboard.writeText(seller.phone);
                  toast("Number copied");
                }}
              >
                Copy number
              </button>
              <a
                href={seller.phone ? `tel:${seller.phone.replace(/\s/g, "")}` : undefined}
                className={cn(
                  press,
                  "inline-flex h-11 flex-1 items-center justify-center rounded-control bg-navy text-sm font-semibold text-surface",
                )}
              >
                Call
              </a>
            </div>
            <button
              type="button"
              onClick={() => setCallOpen(false)}
              className="mt-3 h-10 w-full text-xs font-semibold text-muted"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Gallery({
  listing,
  photo,
  setPhoto,
}: {
  listing: Listing;
  photo: number;
  setPhoto: (index: number) => void;
}) {
  if (!listing.images.length) {
    return (
      <div className="grid h-64 place-items-center rounded-card border border-line bg-brand-soft text-navy">
        <CategoryIcon slug={listing.category} className="size-12" />
      </div>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-card border border-line bg-surface">
      <div
        className="flex snap-x snap-mandatory overflow-x-auto"
        onScroll={(event) => {
          const width = event.currentTarget.clientWidth || 1;
          setPhoto(Math.round(event.currentTarget.scrollLeft / width));
        }}
      >
        {listing.images.map((src) => (
          <img
            key={src}
            src={src}
            alt={listing.title}
            referrerPolicy="no-referrer"
            className="h-72 w-full shrink-0 snap-center object-cover sm:h-96"
          />
        ))}
      </div>
      {listing.images.length > 1 ? (
        <div className="absolute bottom-3 left-0 flex w-full justify-center gap-1.5">
          {listing.images.map((src, index) => (
            <span
              key={src}
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                index === photo ? "bg-surface" : "bg-surface/50",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
