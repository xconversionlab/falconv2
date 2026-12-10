import { Link, createFileRoute } from "@tanstack/react-router";
import { Building2, Heart } from "lucide-react";
import { ListingGrid } from "@/components/listing-card";
import { EmptyState, ScreenHeader, TextLink } from "@/components/widgets";
import { formatPropertyPrice } from "@/lib/market/catalog";
import { useT } from "@/lib/market/i18n";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/saved")({ component: SavedPage });

function SavedPage() {
  const { t } = useT();
  const saved = useMarket((state) => state.saved);
  const listings = useMarket((state) => state.listings);
  const savedProperties = useMarket((state) => state.savedProperties);
  const properties = useMarket((state) => state.properties);

  const items = saved
    .map((id) => listings.find((listing) => listing.id === id))
    .filter((listing) => listing != null);

  const savedProps = savedProperties
    .map((id) => properties.find((p) => p.id === id))
    .filter((p) => p != null);

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader title={t("saved")} />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <h1 className="hidden text-2xl font-semibold tracking-tight text-ink md:block">Saved & wishlist</h1>

        {items.length === 0 && savedProps.length === 0 ? (
          <EmptyState
            icon={<Heart className="size-7" />}
            title="Nothing saved yet"
            body="Sign in and tap the heart on any marketplace listing or property to save it here."
            action={<TextLink to="/">Explore Falcon</TextLink>}
          />
        ) : (
          <div className="space-y-8 md:mt-5">
            {savedProps.length > 0 ? (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Building2 className="size-4 text-navy" />
                  <h2 className="text-base font-bold text-ink">
                    Saved Properties ({savedProps.length})
                  </h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {savedProps.map((p) => (
                    <Link
                      key={p.id}
                      to="/property/$id"
                      params={{ id: p.id }}
                      className="flex gap-3 rounded-card border border-line bg-surface p-3 card-elevated hover:border-navy/40"
                    >
                      {p.images[0] ? (
                        <img
                          src={p.images[0]}
                          alt={p.title}
                          className="size-20 shrink-0 rounded-control object-cover"
                        />
                      ) : (
                        <div className="grid size-20 shrink-0 place-items-center rounded-control bg-brand-soft text-navy">
                          <Building2 className="size-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-mono text-sm font-bold tabular-nums text-navy">
                          {formatPropertyPrice(p)}
                        </p>
                        <p className="truncate text-sm font-semibold text-ink">{p.title}</p>
                        <p className="mt-0.5 text-xs text-muted">
                          {p.locality}, {p.city}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {items.length > 0 ? (
              <section>
                <h2 className="mb-3 text-base font-bold text-ink">
                  Marketplace Wishlist ({items.length})
                </h2>
                <ListingGrid items={items} />
              </section>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
