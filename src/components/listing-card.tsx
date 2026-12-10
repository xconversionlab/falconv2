import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CategoryIcon, PriceTag, press } from "@/components/widgets";
import { categoryLabel, conditionLabel, postedAgo, type Listing } from "@/lib/market/catalog";
import { useT } from "@/lib/market/i18n";
import { toggleWishlistServer } from "@/lib/market/marketplace-api";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

function SaveButton({ id }: { id: string }) {
  const saved = useMarket((state) => state.saved.includes(id));
  const viewerUserId = useMarket((state) => state.viewer.userId);
  const [busy, setBusy] = useState(false);

  const onToggle = async () => {
    if (!viewerUserId) {
      toast.error("Please sign in to save listings");
      return;
    }
    if (busy) return;
    setBusy(true);
    try {
      const res = await toggleWishlistServer({ data: { listingId: id } });
      await useMarket.getState().refreshMarketplace();
      toast.success(res.saved ? "Saved to wishlist" : "Removed from wishlist");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update wishlist");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from saved" : "Save ad"}
      aria-pressed={saved}
      disabled={busy}
      onClick={() => void onToggle()}
      className={cn(
        press,
        "grid size-10 place-items-center rounded-full bg-surface/95 text-ink shadow-card backdrop-blur-sm",
      )}
    >
      <Heart className={cn("size-5", saved && "fill-navy text-navy")} strokeWidth={1.85} />
    </button>
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  const { t } = useT();
  return (
    <article className="group relative">
      <Link
        to="/listing/$id"
        params={{ id: listing.id }}
        className="card-elevated flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface"
      >
        <div className="relative aspect-4/3 overflow-hidden bg-brand-soft">
          {listing.images[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-brand-soft to-desk text-navy">
              <CategoryIcon slug={listing.category} className="size-9" />
            </div>
          )}
          {listing.status === "sold" ? (
            <div className="absolute inset-0 grid place-items-center bg-ink/45">
              <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
                {t("sold")}
              </span>
            </div>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-1.5 px-3 py-3.5">
          <PriceTag listing={listing} className="block text-base font-bold text-ink sm:text-lg" />
          <h2 className="line-clamp-2 min-h-[2.5em] text-sm font-semibold leading-snug text-ink">
            {listing.title}
          </h2>
          <p className="truncate text-xs text-muted sm:text-sm">{listing.area}, {listing.city}</p>
          <p className="text-xs text-muted">{postedAgo(listing.createdAt)}</p>
          {listing.featured || listing.verifiedByAgency ? (
            <div className="mt-1 flex flex-wrap items-center gap-1 text-[11px] font-medium text-muted">
              {listing.featured ? (
                <span className="shrink-0 rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                  {t("featured")}
                </span>
              ) : null}
              {listing.verifiedByAgency ? (
                <span className="shrink-0 rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-navy">
                  {t("verified")}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      </Link>
      <div className="absolute top-2.5 right-2.5">
        <SaveButton id={listing.id} />
      </div>
    </article>
  );
}

export function ListingRow({ listing }: { listing: Listing }) {
  const { t } = useT();
  return (
    <article className="group relative">
      <Link
        to="/listing/$id"
        params={{ id: listing.id }}
        className="card-elevated flex gap-3.5 rounded-card border border-line bg-surface p-3"
      >
        <div className="size-24 shrink-0 overflow-hidden rounded-control bg-brand-soft sm:size-28">
          {listing.images[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-navy">
              <CategoryIcon slug={listing.category} className="size-8" />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 py-0.5 pr-10">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
            <span>{categoryLabel(listing.category)}</span>
            {listing.condition ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{conditionLabel(listing.condition)}</span>
              </>
            ) : null}
            {listing.verifiedByAgency ? (
              <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-navy">
                {t("verified")}
              </span>
            ) : null}
          </div>
          <PriceTag listing={listing} className="mt-1 block text-base text-ink" />
          <h2 className="mt-0.5 line-clamp-1 text-sm font-semibold text-ink sm:text-base">
            {listing.title}
          </h2>
          <p className="mt-1 truncate text-xs text-muted">
            {listing.area}, {listing.city} · {postedAgo(listing.createdAt)}
          </p>
        </div>
      </Link>
      <div className="absolute top-3 right-3">
        <SaveButton id={listing.id} />
      </div>
    </article>
  );
}

export function ListingGrid({ items }: { items: Listing[] }) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {items.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}
