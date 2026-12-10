import { Link, createFileRoute } from "@tanstack/react-router";
import { ListingGrid } from "@/components/listing-card";
import { Avatar, EmptyState, ScreenHeader } from "@/components/widgets";
import { queryListings, sellerFor } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/seller/$id")({
  component: SellerPage,
});

function SellerPage() {
  const { id } = Route.useParams();
  const profile = useMarket((state) => state.profile);
  const listings = useMarket((state) => state.listings);
  const seller = sellerFor(id, profile);
  const mine = id === "me";
  const ads = queryListings(listings, { sellerId: id, status: "active" });
  const city = ads[0]?.city;

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader title={mine ? "Your stall" : seller.name} />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <div className="flex items-center gap-3.5 rounded-card border border-line bg-surface p-5">
          <Avatar name={mine ? profile.name || "You" : seller.name} />
          <div>
            <h1 className="text-lg font-bold text-ink">
              {mine ? profile.name || "You" : seller.name}
            </h1>
            <p className="text-xs text-muted">
              On Falcon since {seller.since}
              {city ? ` · ${city}` : ""}
            </p>
          </div>
        </div>
        <div className="mt-6">
          <h2 className="mb-3 text-base font-bold text-ink">
            {ads.length} live {ads.length === 1 ? "ad" : "ads"}
          </h2>
          {ads.length ? (
            <ListingGrid items={ads} />
          ) : (
            <EmptyState
              icon={<Avatar name={seller.name} />}
              title="No live ads"
              body={
                mine
                  ? "Post something and it will show on your storefront."
                  : "This seller has nothing up right now."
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
