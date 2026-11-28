import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, Flag, Heart, MapPin, Phone, Share2, Shield } from "lucide-react";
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
  const toggleSaved = useMarket((state) => state.toggleSaved);
  const report = useMarket((state) => state.report);
  const bumpViews = useMarket((state) => state.bumpViews);
  const ensureThread = useMarket((state) => state.ensureThread);
  const setStatus = useMarket((state) => state.setStatus);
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
      <div className="flex h-full flex-col">
        <div className="p-2">
          <BackButton />
        </div>
        <p className="px-4 py-10 text-center text-sm font-bold text-muted">This ad is no longer on Falcon.</p>
      </div>
    );
  }

  const seller = sellerFor(listing.sellerId, profile);
  const mine = listing.sellerId === "me";
  const ads = listings.filter((item) => item.sellerId === listing.sellerId && item.status === "active").length;
  const similar = queryListings(listings, { category: listing.category }).filter((item) => item.id !== listing.id).slice(0, 4);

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

  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-3">
          <div className="pointer-events-auto">
            <BackButton light />
          </div>
          <div className="pointer-events-auto flex gap-2">
            <button type="button" aria-label="Share" onClick={() => void share()} className={cn(press, "grid size-11 place-items-center rounded-full bg-surface shadow-sheet")}>
              <Share2 className="size-5" />
            </button>
            <button
              type="button"
              aria-label={saved ? "Remove from saved" : "Save ad"}
              aria-pressed={saved}
              onClick={() => toggleSaved(listing.id)}
              className={cn(press, "grid size-11 place-items-center rounded-full bg-surface shadow-sheet")}
            >
              <Heart className={cn("size-5", saved && "fill-navy text-navy")} />
            </button>
          </div>
        </div>
        <div className="h-full overflow-y-auto">
          <Gallery listing={listing} photo={photo} setPhoto={setPhoto} />
          <div className="space-y-4 px-4 py-4">
            <div>
              <PriceTag listing={listing} className="text-2xl text-navy" />
              {listing.negotiable ? <p className="text-xs font-extrabold text-muted">Negotiable</p> : null}
              <h1 className="mt-1 text-lg font-extrabold leading-snug">{listing.title}</h1>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" />
                  {listing.area}, {listing.city}
                </span>
                <span>{postedAgo(listing.createdAt)}</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Eye className="size-3.5" />
                  {listing.views}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-extrabold text-navy">
                {categoryLabel(listing.category)}
              </span>
              {listing.kind === "rent" ? <Tag>For rent</Tag> : null}
              {listing.kind === "job" ? <Tag>Job</Tag> : null}
              {listing.kind === "sale" && listing.condition ? <Tag>{conditionLabel(listing.condition)}</Tag> : null}
              {listing.status === "sold" ? <Tag>Sold</Tag> : null}
            </div>
            <p className="text-base leading-relaxed">{listing.description}</p>
            <div className="rounded-card bg-brand-soft p-4">
              <p className="flex items-center gap-2 text-sm font-extrabold text-navy">
                <Shield className="size-4" /> Meet safely
              </p>
              <ul className="mt-2 space-y-1 text-sm font-semibold">
                <li>Meet in a busy, public place.</li>
                <li>Never share an OTP or a payment PIN.</li>
                <li>Pay only after you have seen the item.</li>
              </ul>
            </div>
            <Link
              to="/seller/$id"
              params={{ id: listing.sellerId }}
              className="flex items-center gap-3 rounded-card border border-line p-3"
            >
              <Avatar name={seller.name} />
              <div className="min-w-0">
                <p className="font-extrabold">{mine ? "You" : seller.name}</p>
                <p className="text-sm font-semibold text-muted">
                  On Falcon since {seller.since} · {ads} live {ads === 1 ? "ad" : "ads"}
                </p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => {
                if (reported) return;
                report(listing.id);
                toast("Report saved on this device");
              }}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-muted"
            >
              <Flag className="size-4" />
              {reported ? "Reported" : "Report this ad"}
            </button>
            {similar.length ? (
              <section>
                <h2 className="mb-2 text-base font-extrabold">Similar ads</h2>
                <div className="space-y-2">
                  {similar.map((item) => (
                    <ListingRow key={item.id} listing={item} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>

      <footer className="safe-bottom border-t border-line bg-surface/95 px-3 pt-3 backdrop-blur-md">
        {mine ? (
          <div className="flex gap-2">
            <Link
              to="/sell"
              search={{ edit: listing.id }}
              className={cn(press, "inline-flex h-12 flex-1 items-center justify-center rounded-control border border-line font-extrabold")}
            >
              Edit
            </Link>
            <button
              type="button"
              className={cn(press, "h-12 flex-1 rounded-control bg-navy font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]")}
              onClick={() => {
                setStatus(listing.id, listing.status === "sold" ? "active" : "sold");
                toast(listing.status === "sold" ? "Ad is live again" : "Marked as sold");
              }}
            >
              {listing.status === "sold" ? "Relist" : "Mark sold"}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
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
                  placeholder="Your offer"
                  className="h-12 min-w-0 flex-1 rounded-control border border-line px-3 font-bold outline-none focus:border-navy"
                />
                <button type="submit" className={cn(press, "h-12 rounded-control bg-brand px-4 font-extrabold text-navy")}>
                  Send
                </button>
              </form>
            ) : null}
            <div className="flex gap-2">
              <button type="button" onClick={() => setOfferOpen((open) => !open)} className={cn(press, "h-12 rounded-control border border-line px-3 text-sm font-extrabold")}>
                Offer
              </button>
              <button type="button" onClick={() => setCallOpen(true)} className={cn(press, "grid size-12 place-items-center rounded-control border border-line")} aria-label="Call seller">
                <Phone className="size-5" />
              </button>
              <button type="button" onClick={() => openChat()} className={cn(press, "h-12 flex-1 rounded-control bg-navy font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]")}>
                Chat
              </button>
            </div>
          </div>
        )}
      </footer>

      {callOpen ? (
        <div className="fixed inset-0 z-50 flex justify-center bg-ink/40">
          <div className="flex h-full w-full max-w-phone flex-col justify-end">
            <div className="rounded-t-card bg-surface p-5">
              <p className="text-sm font-extrabold text-muted">{seller.name}</p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums">{seller.phone || "No number yet"}</p>
              <p className="mt-1 text-sm font-semibold text-muted">Demo number for this preview. Nothing is connected to a real line.</p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className={cn(press, "h-12 flex-1 rounded-control border border-line font-extrabold")}
                  onClick={() => {
                    if (!seller.phone) return;
                    void navigator.clipboard.writeText(seller.phone);
                    toast("Number copied");
                  }}
                >
                  Copy
                </button>
                <a
                  href={seller.phone ? `tel:${seller.phone.replace(/\s/g, "")}` : undefined}
                  className={cn(press, "inline-flex h-12 flex-1 items-center justify-center rounded-control bg-navy font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]")}
                >
                  Call
                </a>
              </div>
              <button type="button" onClick={() => setCallOpen(false)} className="mt-3 h-11 w-full text-sm font-extrabold text-muted">
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Tag({ children }: { children: string }) {
  return <span className="rounded-full border border-line px-3 py-1 text-xs font-extrabold">{children}</span>;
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
      <div className="grid h-56 place-items-center bg-brand-soft text-navy">
        <CategoryIcon slug={listing.category} className="size-12" />
      </div>
    );
  }
  return (
    <div className="relative">
      <div
        className="flex snap-x snap-mandatory overflow-x-auto"
        onScroll={(event) => {
          const width = event.currentTarget.clientWidth || 1;
          setPhoto(Math.round(event.currentTarget.scrollLeft / width));
        }}
      >
        {listing.images.map((src) => (
          <img key={src} src={src} alt={listing.title} className="h-72 w-full shrink-0 snap-center object-cover" />
        ))}
      </div>
      {listing.images.length > 1 ? (
        <div className="absolute bottom-3 left-0 flex w-full justify-center gap-1.5">
          {listing.images.map((src, index) => (
            <span key={src} className={cn("h-1.5 w-1.5 rounded-full", index === photo ? "bg-surface" : "bg-surface/50")} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
