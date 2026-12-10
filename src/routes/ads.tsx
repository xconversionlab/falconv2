import { Link, createFileRoute } from "@tanstack/react-router";
import { LayoutGrid, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CategoryIcon, EmptyState, press } from "@/components/widgets";
import { formatPrice, postedAgo, type Listing } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ads")({ component: AdsPage });

function AdsPage() {
  const listings = useMarket((state) => state.listings);
  const setStatus = useMarket((state) => state.setStatus);
  const removeListing = useMarket((state) => state.removeListing);
  const bump = useMarket((state) => state.bump);
  const addToCart = useMarket((state) => state.addToCart);
  const [tab, setTab] = useState<"active" | "sold">("active");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const mine = listings.filter((listing) => listing.sellerId === "me" && listing.status === tab);

  return (
    <div className="min-h-full pb-12">
      <div className="mx-auto max-w-5xl px-4 py-5 md:px-6 md:py-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
          <h1 className="text-2xl font-bold text-ink">My Ads</h1>
          <div className="grid grid-cols-2 gap-1 rounded-control bg-desk p-1 sm:w-64">
            {(["active", "sold"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "h-9 rounded-lg text-xs font-semibold transition-colors",
                  tab === key ? "bg-surface text-navy shadow-card" : "text-muted",
                )}
              >
                {key === "active" ? "Active" : "Sold"}
              </button>
            ))}
          </div>
        </div>

        {mine.length === 0 ? (
          <EmptyState
            icon={<LayoutGrid className="size-7" />}
            title={tab === "active" ? "No live ads" : "Nothing sold yet"}
            body={
              tab === "active"
                ? "Post something from your place. It shows up on the marketplace right away."
                : "Ads you mark sold will wait here."
            }
            action={
              tab === "active" ? (
                <Link
                  to="/sell"
                  search={{ edit: "" }}
                  className="inline-flex h-11 items-center justify-center rounded-control bg-navy px-5 text-sm font-semibold text-surface"
                >
                  Post an ad
                </Link>
              ) : undefined
            }
          />
        ) : (
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {mine.map((listing) => (
              <AdRow
                key={listing.id}
                listing={listing}
                confirming={confirmId === listing.id}
                onConfirm={() => setConfirmId(listing.id)}
                onCancel={() => setConfirmId(null)}
                onDelete={() => {
                  removeListing(listing.id);
                  setConfirmId(null);
                  toast("Ad deleted");
                }}
                onStatus={() => {
                  const next = listing.status === "sold" ? "active" : "sold";
                  setStatus(listing.id, next);
                  toast(next === "sold" ? "Marked as sold" : "Ad is live again");
                }}
                onBump={() => {
                  bump(listing.id);
                  toast.success("Bumped to the top");
                }}
                onBoost={() => {
                  addToCart("featured-boost", listing.id);
                  toast.success("Featured boost added to cart");
                }}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function AdRow({
  listing,
  confirming,
  onConfirm,
  onCancel,
  onDelete,
  onStatus,
  onBump,
  onBoost,
}: {
  listing: Listing;
  confirming: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onStatus: () => void;
  onBump: () => void;
  onBoost: () => void;
}) {
  return (
    <li className="rounded-card border border-line bg-surface p-4 card-elevated">
      <Link to="/listing/$id" params={{ id: listing.id }} className="flex gap-3">
        <div className="size-18 shrink-0 overflow-hidden rounded-control bg-brand-soft">
          {listing.images[0] ? (
            <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-navy">
              <CategoryIcon slug={listing.category} className="size-6" />
            </div>
          )}
        </div>
        <span className="min-w-0">
          <span className="block font-mono text-base font-bold tabular-nums text-ink">
            {formatPrice(listing)}
          </span>
          <span className="block truncate text-sm font-semibold text-ink">{listing.title}</span>
          <span className="text-xs text-muted">
            {listing.views} views · {postedAgo(listing.createdAt)}
            {listing.featured ? " · Featured" : ""}
          </span>
        </span>
      </Link>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link
          to="/sell"
          search={{ edit: listing.id }}
          className={cn(
            press,
            "inline-flex h-10 items-center justify-center rounded-control border border-line text-xs font-semibold text-ink",
          )}
        >
          Edit
        </Link>
        {listing.status === "active" ? (
          <button
            type="button"
            onClick={onBump}
            className={cn(
              press,
              "h-10 rounded-control border border-line text-xs font-semibold text-ink",
            )}
          >
            Bump
          </button>
        ) : (
          <button
            type="button"
            onClick={onStatus}
            className={cn(
              press,
              "h-10 rounded-control border border-line text-xs font-semibold text-ink",
            )}
          >
            Relist
          </button>
        )}
        {listing.status === "active" && !listing.featured ? (
          <button
            type="button"
            onClick={onBoost}
            className={cn(
              press,
              "inline-flex h-10 items-center justify-center gap-1 rounded-control border border-brand bg-brand-soft text-xs font-semibold text-navy",
            )}
          >
            <Sparkles className="size-3.5" />
            Boost
          </button>
        ) : null}
        {listing.status === "active" ? (
          <button
            type="button"
            onClick={onStatus}
            className={cn(
              press,
              "h-10 rounded-control border border-line text-xs font-semibold text-ink",
            )}
          >
            Mark sold
          </button>
        ) : null}
        {confirming ? (
          <button
            type="button"
            onClick={onDelete}
            className={cn(
              press,
              "h-10 rounded-control bg-navy text-xs font-semibold text-surface",
            )}
          >
            Confirm delete
          </button>
        ) : (
          <button
            type="button"
            onClick={onConfirm}
            className={cn(
              press,
              "h-10 rounded-control border border-line text-xs font-semibold text-muted",
            )}
          >
            Delete
          </button>
        )}
        {confirming ? (
          <button
            type="button"
            onClick={onCancel}
            className="col-span-2 h-9 text-xs font-semibold text-muted"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </li>
  );
}
