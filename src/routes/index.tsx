import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Heart, Search, Menu, Handshake } from "lucide-react";
import { ListingGrid } from "@/components/listing-card";
import { CategoryIcon, PriceTag, press } from "@/components/widgets";
import { ALL_CITY, CATEGORIES, queryListings, type Listing } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  const city = useMarket((state) => state.city);
  const listings = useMarket((state) => state.listings);
  const reported = useMarket((state) => state.reported);
  const setLocationOpen = useMarket((state) => state.setLocationOpen);
  const board = listings.filter((listing) => !reported.includes(listing.id));
  const local = queryListings(board, { city: city === ALL_CITY ? null : city, sort: "new" });
  const away =
    city === ALL_CITY
      ? []
      : queryListings(board, { sort: "new" }).filter((listing) => listing.city !== city);
  const featured = [...local].sort((a, b) => b.views - a.views).slice(0, 6);

  return (
    <div className="min-h-full pb-4">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 px-4 pt-3 pb-3 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              to="/account"
              aria-label="Open account menu"
              className="grid size-10 place-items-center"
            >
              <Menu className="size-6" />
            </Link>
            <span className="text-2xl font-extrabold tracking-tight text-navy">Falcon</span>
          </div>
          <Link
            to="/saved"
            aria-label="Saved ads"
            className={cnPress("grid size-11 place-items-center rounded-full text-ink")}
          >
            <Heart className="size-5" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setLocationOpen(true)}
          className="mt-1 flex h-11 items-center gap-1 text-left text-sm font-extrabold text-navy"
        >
          <span className="truncate">{city}</span>
          <ChevronDown className="size-4" />
        </button>
        <Link
          to="/search"
          search={{ q: "", cat: "", sort: "new", cond: "", min: "", max: "", scope: "city" }}
          className="flex h-12 items-center gap-2.5 rounded-control border border-line bg-surface px-3.5 text-sm font-bold text-muted shadow-[0_1px_2px_rgb(16_32_51_/_0.04)]"
        >
          <Search className="size-4 text-navy" />
          Search mobiles, cars, sofas
        </Link>
      </header>

      <Link
        to="/account"
        search={{ section: "agency" }}
        className="mx-4 mt-4 flex items-center gap-3 rounded-card bg-navy p-4 text-white"
      >
        <Handshake className="size-7 shrink-0" />
        <div>
          <strong>Become a Falcon Agency Partner</strong>
          <p className="text-xs">Source products. Build your local resale business.</p>
        </div>
      </Link>
      <div className="grid grid-cols-5 gap-2 px-4 py-4">
        {CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            to="/category/$slug"
            params={{ slug: category.slug }}
            className="flex min-w-0 flex-col items-center gap-1.5"
          >
            <span className="grid size-14 place-items-center rounded-card bg-brand-soft text-navy shadow-[inset_0_0_0_1px_rgb(0_184_208_/_0.12)]">
              <CategoryIcon slug={category.slug} className="size-6" />
            </span>
            <span className="text-center text-[11px] font-extrabold leading-tight">
              {category.label}
            </span>
          </Link>
        ))}
      </div>

      {featured.length > 2 ? (
        <section className="pb-1">
          <div className="mb-2 flex items-baseline justify-between px-4">
            <h2 className="text-lg font-extrabold">Featured</h2>
            <span className="text-xs font-extrabold text-muted">Most seen</span>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto px-4">
            {featured.map((listing) => (
              <FeaturedCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="px-4">
        <SectionTitle
          title={city === ALL_CITY ? "Fresh recommendations" : `Fresh in ${city}`}
          count={local.length}
        />
        {local.length ? (
          <ListingGrid items={local} />
        ) : (
          <p className="card-elevated rounded-card border border-line bg-surface px-4 py-6 text-sm font-semibold text-muted">
            Nothing posted in {city} yet. Try another city, or look further away.
          </p>
        )}
      </section>

      {away.length ? (
        <section className="mt-6 px-4">
          <SectionTitle title="Further away" count={away.length} />
          <ListingGrid items={away} />
        </section>
      ) : null}
    </div>
  );
}

function FeaturedCard({ listing }: { listing: Listing }) {
  return (
    <Link to="/listing/$id" params={{ id: listing.id }} className="w-36 shrink-0">
      <div className="relative aspect-4/3 overflow-hidden rounded-card bg-brand-soft shadow-[0_2px_8px_rgb(16_32_51_/_0.06)]">
        {listing.images[0] ? (
          <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-navy">
            <CategoryIcon slug={listing.category} className="size-8" />
          </div>
        )}
      </div>
      <PriceTag listing={listing} className="mt-1 block text-sm text-ink" />
      <p className="line-clamp-2 text-xs font-bold leading-snug">{listing.title}</p>
    </Link>
  );
}

function SectionTitle({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-3 flex items-baseline justify-between">
      <h2 className="text-lg font-extrabold">{title}</h2>
      <span className="text-xs font-extrabold text-muted tabular-nums">{count} ads</span>
    </div>
  );
}

function cnPress(className: string) {
  return `${press} ${className}`;
}
