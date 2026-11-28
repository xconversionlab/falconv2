import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { CategoryIcon, PriceTag, press } from "@/components/widgets";
import { categoryLabel, postedAgo, type Listing } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

function SaveButton({ id }: { id: string }) {
  const saved = useMarket((state) => state.saved.includes(id));
  const toggleSaved = useMarket((state) => state.toggleSaved);
  return (
    <button
      type="button"
      aria-label={saved ? "Remove from saved" : "Save ad"}
      aria-pressed={saved}
      onClick={() => toggleSaved(id)}
      className={cn(
        press,
        "grid size-10 place-items-center rounded-full bg-surface text-ink shadow-sheet",
      )}
    >
      <Heart className={cn("size-5", saved && "fill-navy text-navy")} strokeWidth={1.75} />
    </button>
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="relative">
      <Link
        to="/listing/$id"
        params={{ id: listing.id }}
        className="block overflow-hidden rounded-card border border-line bg-surface"
      >
        <div className="relative aspect-4/3 bg-brand-soft">
          {listing.images[0] ? (
            <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-navy">
              <CategoryIcon slug={listing.category} className="size-10" />
            </div>
          )}
          {listing.status === "sold" ? (
            <span className="absolute bottom-2 left-2 rounded-full bg-ink px-2 py-0.5 text-xs font-extrabold text-surface">
              Sold
            </span>
          ) : null}
        </div>
        <div className="space-y-0.5 p-2.5">
          <PriceTag listing={listing} className="block text-base text-ink" />
          <h2 className="line-clamp-2 text-sm font-bold leading-snug">{listing.title}</h2>
          <p className="truncate text-xs font-semibold text-muted">
            {listing.area}, {listing.city}
          </p>
          <p className="text-xs font-semibold text-muted">{postedAgo(listing.createdAt)}</p>
        </div>
      </Link>
      <div className="absolute top-2 right-2">
        <SaveButton id={listing.id} />
      </div>
    </article>
  );
}

export function ListingRow({ listing }: { listing: Listing }) {
  return (
    <article className="relative">
      <Link
        to="/listing/$id"
        params={{ id: listing.id }}
        className="flex gap-3 rounded-card border border-line bg-surface p-2"
      >
        <div className="size-24 shrink-0 overflow-hidden rounded-control bg-brand-soft">
          {listing.images[0] ? (
            <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-navy">
              <CategoryIcon slug={listing.category} className="size-8" />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 py-0.5 pr-8">
          <PriceTag listing={listing} className="text-base text-ink" />
          <h2 className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug">{listing.title}</h2>
          <p className="mt-1 truncate text-xs font-semibold text-muted">
            {categoryLabel(listing.category)} · {listing.area}
          </p>
          <p className="text-xs font-semibold text-muted">
            {listing.city} · {postedAgo(listing.createdAt)}
          </p>
        </div>
      </Link>
      <div className="absolute top-2 right-2">
        <SaveButton id={listing.id} />
      </div>
    </article>
  );
}

export function ListingGrid({ items }: { items: Listing[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}
