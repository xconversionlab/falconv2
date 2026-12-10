import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Crown,
  Handshake,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ListingGrid } from "@/components/listing-card";
import { CategoryIcon, PriceTag, press } from "@/components/widgets";
import { ALL_CITY, CATEGORIES, queryListings, type Listing } from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  const city = useMarket((state) => state.city);
  const listings = useMarket((state) => state.listings);
  const reported = useMarket((state) => state.reported);
  const properties = useMarket((state) => state.properties);
  const setLocationOpen = useMarket((state) => state.setLocationOpen);

  const board = listings.filter((listing) => !reported.includes(listing.id) && !listing.flagged);
  const local = queryListings(board, { city: city === ALL_CITY ? null : city, sort: "new" });
  const away =
    city === ALL_CITY
      ? []
      : queryListings(board, { sort: "new" }).filter((listing) => listing.city !== city);
  const featured = [...board]
    .filter((l) => l.featured || l.verifiedByAgency)
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  return (
    <div className="min-h-full">
      {/* Mobile Header (compact <=15% sticky cap) */}
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg font-extrabold tracking-tight text-navy">Falcon</span>
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="flex min-h-10 items-center gap-1 text-left text-xs font-semibold text-navy truncate"
            >
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">{city}</span>
              <ChevronDown className="size-3.5 shrink-0" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <Link
              to="/search"
              search={{
                q: "",
                cat: "",
                sort: "new",
                cond: "",
                min: "",
                max: "",
                scope: "city",
                verified: false,
                negotiable: false,
              }}
              aria-label="Search Falcon"
              className="grid size-11 place-items-center rounded-full text-ink"
            >
              <Search className="size-5" />
            </Link>
            <Link
              to="/saved"
              aria-label="Saved ads"
              className="grid size-11 place-items-center rounded-full text-ink"
            >
              <Heart className="size-5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-4 pt-4 md:px-6 md:pt-8">
        {/* Hero & Search Showcase */}
        <section className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-card border border-line bg-surface p-6 lg:col-span-7 lg:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold tracking-wide text-navy">
                  Trusted commerce · Real estate · Partner network
                </p>
                <button
                  type="button"
                  onClick={() => setLocationOpen(true)}
                  className="hidden items-center gap-1.5 rounded-control border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-desk md:inline-flex"
                >
                  <MapPin className="size-3.5 text-navy" />
                  <span>{city}</span>
                  <ChevronDown className="size-3.5 text-muted" />
                </button>
              </div>
              <h1 className="mt-3 max-w-2xl text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Buy, sell, lease, and source across India with verified local trust.
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Pre-owned goods, RERA-listed properties, authorized Falcon Agency inspections, and
                priority memberships in one unified platform.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <Link
                to="/search"
                search={{
                  q: "",
                  cat: "",
                  sort: "new",
                  cond: "",
                  min: "",
                  max: "",
                  scope: "city",
                  verified: false,
                  negotiable: false,
                }}
                className="flex h-12 items-center gap-3 rounded-control border border-line bg-paper px-4 text-sm font-medium text-muted transition-colors hover:border-navy/40"
              >
                <Search className="size-4 shrink-0 text-navy" />
                <span className="truncate">
                  Search mobiles, 2 BHK flats, SUVs, laptops in {city}…
                </span>
                <span className="ml-auto hidden text-xs font-semibold text-navy sm:inline">
                  Advanced search
                </span>
              </Link>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <VerticalTile
                  to="/real-estate"
                  icon={<Building2 className="size-4 text-navy" />}
                  title="Real Estate"
                  meta={`${properties.length} properties`}
                />
                <VerticalTile
                  to="/agency"
                  icon={<Handshake className="size-4 text-navy" />}
                  title="Falcon Agency"
                  meta="Partner desk"
                />
                <VerticalTile
                  to="/premium"
                  icon={<Crown className="size-4 text-navy" />}
                  title="Premium Plans"
                  meta="Elite & Boosts"
                />
                <VerticalTile
                  to="/admin"
                  icon={<ShieldCheck className="size-4 text-navy" />}
                  title="Admin Console"
                  meta="Operations"
                />
              </div>
            </div>
          </div>

          <Link
            to="/real-estate"
            className="group relative hidden overflow-hidden rounded-card border border-line bg-ink lg:col-span-5 lg:block"
          >
            <img
              src={MEDIA.estateModernVilla}
              alt="Featured coastal residence in Mumbai"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-surface">
              <p className="text-xs font-semibold text-brand-soft">
                Falcon Real Estate · RERA Verified
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight">
                Explore residential, commercial & land inventory
              </h2>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-surface">
                Open map discovery <ArrowRight className="size-4" />
              </span>
            </div>
          </Link>
        </section>

        {/* Categories */}
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-lg font-bold tracking-tight text-ink">Browse categories</h2>
            <Link
              to="/search"
              search={{
                q: "",
                cat: "",
                sort: "new",
                cond: "",
                min: "",
                max: "",
                scope: "all",
                verified: false,
                negotiable: false,
              }}
              className="text-xs font-semibold text-navy hover:underline"
            >
              All India catalog
            </Link>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to="/category/$slug"
                params={{ slug: category.slug }}
                className={cnPress(
                  "flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-2.5 text-center transition-colors hover:border-navy/40",
                )}
              >
                <span className="grid size-10 place-items-center rounded-control bg-brand-soft text-navy">
                  <CategoryIcon slug={category.slug} className="size-5" />
                </span>
                <span className="w-full truncate text-[11px] font-semibold text-ink">
                  {category.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured & Agency Verified */}
        {featured.length > 0 ? (
          <section>
            <div className="mb-3 flex items-baseline justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-ink">
                  Featured & agency-inspected
                </h2>
                <p className="text-xs text-muted">
                  Priority placement and partner-verified stock
                </p>
              </div>
              <Link
                to="/premium"
                className="text-xs font-semibold text-navy hover:underline whitespace-nowrap"
              >
                Boost an ad
              </Link>
            </div>
            <div className="no-scrollbar flex gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
              {featured.map((listing) => (
                <FeaturedCard key={listing.id} listing={listing} />
              ))}
            </div>
          </section>
        ) : null}

        {/* Fresh Local Listings */}
        <section>
          <SectionTitle
            title={city === ALL_CITY ? "Fresh across India" : `Fresh in ${city}`}
            count={local.length}
          />
          {local.length ? (
            <ListingGrid items={local} />
          ) : (
            <div className="rounded-card border border-line bg-surface p-6 text-sm text-muted">
              No active ads in {city} yet.{" "}
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className="font-semibold text-navy underline"
              >
                Switch city
              </button>{" "}
              or browse listings further away below.
            </div>
          )}
        </section>

        {/* Further Away */}
        {away.length ? (
          <section>
            <SectionTitle title="Available across other cities" count={away.length} />
            <ListingGrid items={away} />
          </section>
        ) : null}
      </div>
    </div>
  );
}

function VerticalTile({
  to,
  icon,
  title,
  meta,
}: {
  to: "/real-estate" | "/agency" | "/premium" | "/admin";
  icon: React.ReactNode;
  title: string;
  meta: string;
}) {
  return (
    <Link
      to={to}
      className={cnPress(
        "flex flex-col justify-between rounded-control border border-line bg-paper p-3 transition-colors hover:border-navy/40 hover:bg-surface",
      )}
    >
      <div className="flex items-center justify-between">
        {icon}
        <ArrowRight className="size-3.5 text-muted" />
      </div>
      <div className="mt-2">
        <p className="truncate text-xs font-bold text-ink">{title}</p>
        <p className="truncate text-[11px] text-muted">{meta}</p>
      </div>
    </Link>
  );
}

function FeaturedCard({ listing }: { listing: Listing }) {
  return (
    <Link
      to="/listing/$id"
      params={{ id: listing.id }}
      className="group w-44 shrink-0 overflow-hidden rounded-card border border-line bg-surface lg:w-auto"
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
          <div className="grid h-full place-items-center text-navy">
            <CategoryIcon slug={listing.category} className="size-8" />
          </div>
        )}
      </div>
      <div className="p-3">
        <PriceTag listing={listing} className="block text-sm text-ink" />
        <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-ink">{listing.title}</p>
        <p className="mt-0.5 truncate text-[11px] text-muted">{listing.city}</p>
      </div>
    </Link>
  );
}

function SectionTitle({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-3 flex items-baseline justify-between">
      <h2 className="text-lg font-bold tracking-tight text-ink">{title}</h2>
      <span className="font-mono text-xs font-medium text-muted tabular-nums">
        {count} {count === 1 ? "ad" : "ads"}
      </span>
    </div>
  );
}

function cnPress(className: string) {
  return `${press} ${className}`;
}
