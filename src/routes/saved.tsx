import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ListingGrid } from "@/components/listing-card";
import { EmptyState, ScreenHeader, TextLink } from "@/components/widgets";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/saved")({ component: SavedPage });

function SavedPage() {
  const saved = useMarket((state) => state.saved);
  const listings = useMarket((state) => state.listings);
  const items = saved
    .map((id) => listings.find((listing) => listing.id === id))
    .filter((listing) => listing != null);

  return (
    <div className="min-h-full pb-6">
      <ScreenHeader title="Saved" />
      <div className="px-4 py-4">
        {items.length ? (
          <ListingGrid items={items} />
        ) : (
          <EmptyState
            icon={<Heart className="size-7" />}
            title="Nothing saved"
            body="Tap the heart on an ad and it will wait for you here."
            action={<TextLink to="/">Find something</TextLink>}
          />
        )}
      </div>
    </div>
  );
}
