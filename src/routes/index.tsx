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
} from "lucide-react";
import { ListingGrid } from "@/components/listing-card";
import { BrandMark, CategoryIcon, ListingSkeletonGrid, PriceTag, press } from "@/components/widgets";
import { ALL_CITY, CATEGORIES, queryListings, type Listing } from "@/lib/market/catalog";
import { useT } from "@/lib/market/i18n";
import { MEDIA } from "@/lib/market/media";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  const { t, lang } = useT();
  const city = useMarket((state) => state.city);
  const listings = useMarket((state) => state.listings);
  const reported = useMarket((state) => state.reported);
  const saved = useMarket((state) => state.saved);
  const savedProperties = useMarket((state) => state.savedProperties);
  const properties = useMarket((state) => state.properties);
  const hydrating = useMarket((state) => state.hydrating);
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
  const totalSaved = saved.length + savedProperties.length;

  return (
    <div className="min-h-full">
      {/* Mobile Header — compact wordmark, location and full-width search */}
      <header className="border-b border-line bg-paper px-4 pb-3 pt-3 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <BrandMark size="lg" className="min-h-10" />
          <Link to="/saved" aria-label={t("saved")} className="grid size-11 place-items-center rounded-full text-ink">
            <Heart className="size-6" strokeWidth={1.9} />
          </Link>
        </div>
        <button type="button" onClick={() => setLocationOpen(true)} className="mt-1 flex min-h-10 items-center gap-1.5 text-left text-sm font-bold text-navy">
          <span className="truncate">{city}</span>
          <ChevronDown className="size-4 shrink-0" />
        </button>
        <Link
          to="/search"
          search={{ q: "", cat: "", sort: "new", cond: "", min: "", max: "", scope: "city", verified: false, negotiable: false }}
          aria-label="Search Falcon"
          className="mt-1 flex min-h-12 items-center gap-3 rounded-card border border-line bg-surface px-4 text-muted shadow-card"
        >
          <Search className="size-5 shrink-0 text-navy" />
          <span className="truncate text-sm font-semibold">{lang === "en" ? "Search mobiles, cars, sofas" : t("searchPlaceholder")}</span>
        </Link>
      </header>

      <div className="mx-auto w-full min-w-0 max-w-7xl flex flex-col gap-6 px-4 pt-4 md:gap-8 md:px-6 md:pt-8">
        <section className="hidden min-w-0 items-stretch gap-6 md:grid lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-between rounded-card border border-line bg-surface p-5 sm:p-6 lg:col-span-7 lg:p-8">
            <div className="min-w-0">
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                <p className="min-w-0 text-[11px] font-semibold tracking-[0.08em] text-navy uppercase">
                  {t("heroTag")}
                </p>
                <button
                  type="button"
                  onClick={() => setLocationOpen(true)}
                  className="hidden items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-desk md:inline-flex"
                >
                  <MapPin className="size-3.5 text-navy" />
                  <span>{city}</span>
                  <ChevronDown className="size-3.5 text-muted" />
                </button>
              </div>
              <h1 className="mt-3 max-w-full text-[1.65rem] leading-[1.15] font-semibold tracking-tight text-balance text-ink sm:text-3xl">
                {t("heroTitle")}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {t("heroBody")}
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
                className="flex h-12 items-center gap-3 rounded-full border border-line bg-paper px-4 text-sm text-muted transition-colors hover:border-navy/30"
              >
                <Search className="size-4 shrink-0 text-navy" />
                <span className="truncate">
                  {t("searchPlaceholder")} {city}…
                </span>
                <span className="ml-auto hidden text-xs font-semibold text-navy sm:inline">
                  {t("advancedSearch")}
                </span>
              </Link>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <VerticalTile
                  to="/real-estate"
                  icon={<Building2 className="size-4 text-navy" />}
                  title={t("realEstate")}
                  meta={`${properties.length} listed`}
                />
                <VerticalTile
                  to="/agency"
                  icon={<Handshake className="size-4 text-navy" />}
                  title={t("agency")}
                  meta="Partner desk"
                />
                <VerticalTile
                  to="/premium"
                  icon={<Crown className="size-4 text-navy" />}
                  title={t("premium")}
                  meta="Elite & Boosts"
                />
                <VerticalTile
                  to="/saved"
                  icon={<Heart className="size-4 text-navy" />}
                  title={t("saved")}
                  meta={`${totalSaved} saved`}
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
              alt="Featured coastal residence"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-ink/15 to-ink/5" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-surface">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-brand-soft uppercase">
                Falcon Real Estate
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight">
                Explore residential, commercial & land inventory
              </h2>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-surface">
                {t("exploreMap")} <ArrowRight className="size-4" />
              </span>
            </div>
          </Link>
        </section>

        {/* Categories */}
        <section>
          <div className="mb-3 hidden items-baseline justify-between md:flex">
            <h2 className="text-base font-semibold tracking-tight text-ink sm:text-lg">{t("browseCategories")}</h2>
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
              {t("allIndiaCatalog")}
            </Link>
          </div>
          <div className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] max-w-none gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:w-auto sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:px-0 lg:grid-cols-10">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to="/category/$slug"
                params={{ slug: category.slug }}
                className={cnPress(
                  "flex w-[4.4rem] shrink-0 flex-col items-center gap-1.5 rounded-card text-center transition-colors sm:w-auto sm:border sm:border-line sm:bg-surface sm:px-1.5 sm:py-3",
                )}
              >
                <span className="grid size-14 place-items-center rounded-[1.25rem] border border-[#cde9ee] bg-brand-soft text-navy sm:size-10 sm:rounded-full">
                  <CategoryIcon slug={category.slug} className="size-6 sm:size-5" />
                </span>
                <span className="w-full text-xs font-bold leading-snug text-ink sm:truncate sm:text-[11px]">
                  {category.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured & Agency Verified */}
        {featured.length > 0 ? (
          <section className="order-3 md:order-none">
            <div className="mb-3 flex items-baseline justify-between">
              <div>
                <h2 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                  {t("featuredInspected")}
                </h2>
                <p className="text-xs text-muted">
                  Priority placement and partner-verified stock
                </p>
              </div>
              <Link
                to="/premium"
                className="text-xs font-semibold text-navy hover:underline whitespace-nowrap"
              >
                {t("boostAd")}
              </Link>
            </div>
            <div className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] gap-3 overflow-x-auto px-4 pb-1 lg:mx-0 lg:grid lg:w-auto lg:grid-cols-6 lg:gap-3.5 lg:overflow-visible lg:px-0">
              {featured.map((listing) => (
                <FeaturedCard key={listing.id} listing={listing} />
              ))}
            </div>
          </section>
        ) : null}

        {/* Fresh Local Listings */}
        <section>
          <SectionTitle
            title={city === ALL_CITY ? t("freshAcrossIndia") : `${t("freshIn")} ${city}`}
            count={local.length}
          />
          {hydrating && local.length === 0 ? (
            <ListingSkeletonGrid />
          ) : local.length ? (
            <ListingGrid items={local} />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface p-6 text-sm text-muted">
              <span>
                {t("noAdsCity")}{" "}
                <button
                  type="button"
                  onClick={() => setLocationOpen(true)}
                  className="font-semibold text-navy underline"
                >
                  {t("selectLocation")}
                </button>
              </span>
              <Link
                to="/sell"
                search={{ edit: "" }}
                className="inline-flex h-10 items-center rounded-control bg-navy px-4 text-xs font-semibold text-surface"
              >
                {t("postAd")}
              </Link>
            </div>
          )}
        </section>

        {/* Compact mobile services keep all current Falcon features accessible. */}
        <section className="order-2 grid grid-cols-2 gap-2.5 md:hidden" aria-label="Falcon services">
          <Link to="/search" search={{ q: "", cat: "", sort: "new", cond: "", min: "", max: "", scope: "all", verified: false, negotiable: false }} className="col-span-2 flex items-center justify-between rounded-control border border-line bg-surface px-3 py-3 text-sm font-semibold text-navy">
            {t("allIndiaCatalog")} <ArrowRight className="size-4" />
          </Link>
          <VerticalTile to="/real-estate" icon={<Building2 className="size-5 text-navy" />} title={t("realEstate")} meta={`${properties.length} listed`} />
          <VerticalTile to="/agency" icon={<Handshake className="size-5 text-navy" />} title={t("agency")} meta="Partner desk" />
          <VerticalTile to="/premium" icon={<Crown className="size-5 text-navy" />} title={t("premium")} meta="Elite & Boosts" />
          <VerticalTile to="/saved" icon={<Heart className="size-5 text-navy" />} title={t("saved")} meta={`${totalSaved} saved`} />
        </section>

        {/* Further Away */}
        {away.length ? (
          <section>
            <SectionTitle title={t("availableOtherCities")} count={away.length} />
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
  to: "/real-estate" | "/agency" | "/premium" | "/saved";
  icon: React.ReactNode;
  title: string;
  meta: string;
}) {
  return (
    <Link
      to={to}
      className={cnPress(
        "flex min-h-[5.5rem] flex-col justify-between rounded-control border border-line bg-paper p-3 transition-colors hover:border-navy/25 hover:bg-surface",
      )}
    >
      <div className="flex items-center justify-between">
        {icon}
        <ArrowRight className="size-3.5 text-muted" />
      </div>
      <div className="mt-2">
        <p className="truncate text-xs font-semibold text-ink">{title}</p>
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
      <h2 className="text-lg font-bold tracking-tight text-ink sm:text-xl">{title}</h2>
      <span className="text-xs font-medium text-muted tabular-nums">
        {count} {count === 1 ? "ad" : "ads"}
      </span>
    </div>
  );
}

function cnPress(className: string) {
  return `${press} ${className}`;
}
