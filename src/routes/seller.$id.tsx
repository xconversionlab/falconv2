import { Link, createFileRoute } from "@tanstack/react-router";
import { ListingGrid } from "@/components/listing-card";
import { Avatar, EmptyState, ScreenHeader } from "@/components/widgets";
import { queryListings } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/seller/$id")({
  component: SellerPage,
});

function SellerPage() {
  const { id } = Route.useParams();
  const profile = useMarket((state) => state.profile);
  const viewer = useMarket((state) => state.viewer);
  const listings = useMarket((state) => state.listings);
  const mine = viewer.userId === id;
  const ads = queryListings(listings, { sellerId: id, status: "active" });
  const sellerName = mine ? profile.name || "You" : (ads[0]?.sellerName || "Falcon Seller");
  const city = ads[0]?.city;

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader title={mine ? "Your stall" : sellerName} />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <div className="flex items-center gap-3.5 rounded-card border border-line bg-surface p-5">
          <Avatar name={sellerName} />
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-ink">{sellerName}</h1>
            <p className="mt-0.5 text-xs text-muted">
              Falcon seller{city ? ` · ${city}` : ""}
            </p>
          </div>
        </div>
        <div className="mt-6">
          <h2 className="mb-3 text-sm font-semibold text-ink">
            {ads.length} live {ads.length === 1 ? "ad" : "ads"}
          </h2>
          {ads.length ? (
            <ListingGrid items={ads} />
          ) : (
            <EmptyState
              icon={<Avatar name={sellerName} />}
              title="No live ads"
              body={
                mine
                  ? "Post something and it will show on your storefront."
                  : "This seller has nothing active right now."
              }
              action={
                mine ? (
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
          )}
        </div>
      </div>
    </div>
  );
}
