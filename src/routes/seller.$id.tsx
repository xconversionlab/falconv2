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
    <div className="min-h-full pb-6">
      <ScreenHeader title={mine ? "Your stall" : seller.name} />
      <div className="flex items-center gap-3 px-4 py-4">
        <Avatar name={mine ? profile.name || "You" : seller.name} />
        <div>
          <p className="font-extrabold">{mine ? profile.name || "You" : seller.name}</p>
          <p className="text-sm font-semibold text-muted">
            On Falcon since {seller.since}
            {city ? ` · ${city}` : ""}
          </p>
        </div>
      </div>
      <div className="px-4">
        <h2 className="mb-3 text-base font-extrabold">
          {ads.length} live {ads.length === 1 ? "ad" : "ads"}
        </h2>
        {ads.length ? (
          <ListingGrid items={ads} />
        ) : (
          <EmptyState
            icon={<Avatar name={seller.name} />}
            title="No live ads"
            body={mine ? "Post something and it will show on your stall." : "This seller has nothing up right now."}
            action={
              mine ? (
                <Link to="/sell" search={{ edit: "" }} className="inline-flex h-12 items-center justify-center rounded-control bg-navy px-5 font-extrabold text-surface">
                  Post an ad
                </Link>
              ) : undefined
            }
          />
        )}
      </div>
    </div>
  );
}
