import { Link, createFileRoute } from "@tanstack/react-router";
import { LayoutGrid } from "lucide-react";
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
  const [tab, setTab] = useState<"active" | "sold">("active");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const mine = listings.filter((listing) => listing.sellerId === "me" && listing.status === tab);

  return (
    <div className="min-h-full pb-6">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 px-4 pt-4 backdrop-blur-md">
        <h1 className="text-xl font-extrabold">My ads</h1>
        <div className="mt-3 grid grid-cols-2 gap-1 pb-3">
          {(["active", "sold"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={cn("h-10 rounded-control text-sm font-extrabold transition-colors", tab === key ? "bg-navy text-surface shadow-[0_1px_4px_rgb(8_72_152_/_0.25)]" : "text-muted")}
            >
              {key === "active" ? "Active" : "Sold"}
            </button>
          ))}
        </div>
      </header>
      {mine.length === 0 ? (
        <EmptyState
          icon={<LayoutGrid className="size-7" />}
          title={tab === "active" ? "No live ads" : "Nothing sold yet"}
          body={tab === "active" ? "Post something from your place. It shows up on the board right away." : "Ads you mark sold will wait here."}
          action={
            tab === "active" ? (
              <Link to="/sell" search={{ edit: "" }} className="inline-flex h-12 items-center justify-center rounded-control bg-navy px-5 text-base font-extrabold text-surface">
                Post an ad
              </Link>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-3 px-4 py-4">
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
                toast("Bumped to the top");
              }}
            />
          ))}
        </ul>
      )}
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
}: {
  listing: Listing;
  confirming: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onStatus: () => void;
  onBump: () => void;
}) {
  return (
    <li className="rounded-card border border-line bg-surface p-3">
      <Link to="/listing/$id" params={{ id: listing.id }} className="flex gap-3">
        <div className="size-16 shrink-0 overflow-hidden rounded-control bg-brand-soft">
          {listing.images[0] ? (
            <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-navy">
              <CategoryIcon slug={listing.category} className="size-6" />
            </div>
          )}
        </div>
        <span className="min-w-0">
          <span className="block font-extrabold tabular-nums">{formatPrice(listing)}</span>
          <span className="block truncate text-sm font-bold">{listing.title}</span>
          <span className="text-xs font-bold text-muted">
            {listing.views} views · {postedAgo(listing.createdAt)}
          </span>
        </span>
      </Link>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link to="/sell" search={{ edit: listing.id }} className={cn(press, "inline-flex h-11 items-center justify-center rounded-control border border-line text-sm font-extrabold")}>
          Edit
        </Link>
        {listing.status === "active" ? (
          <button type="button" onClick={onBump} className={cn(press, "h-11 rounded-control border border-line text-sm font-extrabold")}>
            Bump
          </button>
        ) : (
          <button type="button" onClick={onStatus} className={cn(press, "h-11 rounded-control border border-line text-sm font-extrabold")}>
            Relist
          </button>
        )}
        {listing.status === "active" ? (
          <button type="button" onClick={onStatus} className={cn(press, "h-11 rounded-control border border-line text-sm font-extrabold")}>
            Mark sold
          </button>
        ) : null}
        {confirming ? (
          <button type="button" onClick={onDelete} className={cn(press, "h-11 rounded-control bg-navy text-sm font-extrabold text-surface")}>
            Confirm delete
          </button>
        ) : (
          <button type="button" onClick={onConfirm} className={cn(press, "h-11 rounded-control border border-line text-sm font-extrabold text-muted")}>
            Delete
          </button>
        )}
        {confirming ? (
          <button type="button" onClick={onCancel} className="col-span-2 h-10 text-sm font-extrabold text-muted">
            Cancel
          </button>
        ) : null}
      </div>
    </li>
  );
}
