import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ListingGrid, ListingRow } from "@/components/listing-card";
import { BackButton, EmptyState, Field, fieldClass, press } from "@/components/widgets";
import {
  ALL_CITY,
  CATEGORIES,
  CONDITIONS,
  categoryLabel,
  queryListings,
  type Condition,
  type SortKey,
} from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

type SearchParams = {
  q: string;
  cat: string;
  sort: SortKey;
  cond: string;
  min: string;
  max: string;
  scope: "city" | "all";
  verified: boolean;
  negotiable: boolean;
};

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === "string" ? search.q : "",
    cat: typeof search.cat === "string" ? search.cat : "",
    sort: search.sort === "low" || search.sort === "high" ? search.sort : "new",
    cond: typeof search.cond === "string" ? search.cond : "",
    min: typeof search.min === "string" ? search.min : "",
    max: typeof search.max === "string" ? search.max : "",
    scope: search.scope === "all" ? "all" : "city",
    verified: search.verified === true || search.verified === "true",
    negotiable: search.negotiable === true || search.negotiable === "true",
  }),
  component: SearchPage,
});

function asNumber(value: string) {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function SearchPage() {
  const params = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const input = useRef<HTMLInputElement>(null);
  const listings = useMarket((state) => state.listings);
  const reported = useMarket((state) => state.reported);
  const city = useMarket((state) => state.city);
  const recent = useMarket((state) => state.recent);
  const pushRecent = useMarket((state) => state.pushRecent);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    input.current?.focus();
  }, []);

  const update = (patch: Partial<SearchParams>) => {
    void navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });
  };

  const condition = CONDITIONS.some((item) => item.id === params.cond)
    ? (params.cond as Condition)
    : null;
  const items = queryListings(
    listings.filter((listing) => !reported.includes(listing.id) && !listing.flagged),
    {
      q: params.q,
      category: params.cat || null,
      condition,
      min: asNumber(params.min),
      max: asNumber(params.max),
      sort: params.sort,
      city: params.scope === "all" ? null : city,
      verifiedOnly: params.verified,
      negotiableOnly: params.negotiable,
    },
  );
  const filtering = Boolean(
    params.q ||
      params.cat ||
      params.cond ||
      params.min ||
      params.max ||
      params.scope === "all" ||
      params.verified ||
      params.negotiable,
  );

  const filterPanel = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-xs font-semibold text-muted">Sort order</p>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["new", "Newest"],
              ["low", "Price: low"],
              ["high", "Price: high"],
            ] as const
          ).map(([key, label]) => (
            <FilterButton key={key} active={params.sort === key} onClick={() => update({ sort: key })}>
              {label}
            </FilterButton>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-muted">Location scope</p>
        <div className="grid grid-cols-2 gap-1.5 rounded-control bg-paper p-1 border border-line">
          <button
            type="button"
            onClick={() => update({ scope: "city" })}
            className={cn(
              "h-9 rounded-lg text-xs font-semibold transition-colors",
              params.scope === "city" ? "bg-surface text-navy shadow-card" : "text-muted",
            )}
          >
            {city === ALL_CITY ? ALL_CITY : city}
          </button>
          <button
            type="button"
            onClick={() => update({ scope: "all" })}
            className={cn(
              "h-9 rounded-lg text-xs font-semibold transition-colors",
              params.scope === "all" ? "bg-surface text-navy shadow-card" : "text-muted",
            )}
          >
            All India
          </button>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-muted">Category</p>
        <div className="flex flex-wrap gap-1.5">
          <FilterButton active={!params.cat} onClick={() => update({ cat: "" })}>
            All
          </FilterButton>
          {CATEGORIES.map((category) => (
            <FilterButton
              key={category.slug}
              active={params.cat === category.slug}
              onClick={() => update({ cat: params.cat === category.slug ? "" : category.slug })}
            >
              {category.label}
            </FilterButton>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-muted">Condition</p>
        <div className="flex flex-wrap gap-1.5">
          <FilterButton active={!params.cond} onClick={() => update({ cond: "" })}>
            Any
          </FilterButton>
          {CONDITIONS.map((item) => (
            <FilterButton
              key={item.id}
              active={params.cond === item.id}
              onClick={() => update({ cond: params.cond === item.id ? "" : item.id })}
            >
              {item.label}
            </FilterButton>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Field label="Min ₹">
          <input
            inputMode="numeric"
            value={params.min}
            onChange={(event) => update({ min: event.target.value.replace(/[^\d]/g, "") })}
            className={fieldClass}
            placeholder="0"
          />
        </Field>
        <Field label="Max ₹">
          <input
            inputMode="numeric"
            value={params.max}
            onChange={(event) => update({ max: event.target.value.replace(/[^\d]/g, "") })}
            className={fieldClass}
            placeholder="Any"
          />
        </Field>
      </div>

      <div className="space-y-2 pt-1">
        <label className="flex min-h-10 cursor-pointer items-center justify-between rounded-control border border-line bg-paper px-3 text-sm font-medium">
          <span>Agency verified only</span>
          <input
            type="checkbox"
            checked={params.verified}
            onChange={(e) => update({ verified: e.target.checked })}
            className="size-4 accent-navy"
          />
        </label>
        <label className="flex min-h-10 cursor-pointer items-center justify-between rounded-control border border-line bg-paper px-3 text-sm font-medium">
          <span>Negotiable price only</span>
          <input
            type="checkbox"
            checked={params.negotiable}
            onChange={(e) => update({ negotiable: e.target.checked })}
            className="size-4 accent-navy"
          />
        </label>
      </div>

      <button
        type="button"
        className={cn(
          press,
          "h-10 w-full rounded-control border border-line bg-surface text-xs font-semibold text-ink hover:bg-paper",
        )}
        onClick={() =>
          update({
            cat: "",
            cond: "",
            min: "",
            max: "",
            sort: "new",
            scope: "city",
            verified: false,
            negotiable: false,
          })
        }
      >
        Reset filters
      </button>
    </div>
  );

  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 px-2 py-2.5 backdrop-blur-md md:px-6">
        <form
          className="mx-auto flex max-w-7xl items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            pushRecent(params.q);
            input.current?.blur();
          }}
        >
          <BackButton />
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-navy" />
            <input
              ref={input}
              value={params.q}
              onChange={(event) => update({ q: event.target.value })}
              placeholder="Search smartphones, bikes, 2 BHK, MacBooks…"
              className={cn(fieldClass, "pr-10 pl-10")}
            />
            {params.q ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => update({ q: "" })}
                className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Filters"
            onClick={() => setFiltersOpen(true)}
            className={cn(
              press,
              "grid size-11 place-items-center rounded-control border border-line bg-surface text-navy lg:hidden",
            )}
          >
            <SlidersHorizontal className="size-5" />
          </button>
        </form>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="hidden rounded-card border border-line bg-surface p-5 lg:col-span-3 lg:block lg:self-start">
            <h2 className="mb-4 text-sm font-bold text-ink">Filters</h2>
            {filterPanel}
          </aside>

          <main className="space-y-4 lg:col-span-9">
            {!filtering && recent.length ? (
              <div>
                <p className="mb-2 text-xs font-semibold text-muted">Recent searches</p>
                <div className="flex flex-wrap gap-2">
                  {recent.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => update({ q: term })}
                      className="h-9 rounded-control border border-line bg-surface px-3 text-xs font-semibold text-ink hover:border-navy/40"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-muted tabular-nums">
                {items.length} results ·{" "}
                {params.scope === "all" || city === ALL_CITY ? ALL_CITY : city}
                {params.cat ? ` · ${categoryLabel(params.cat)}` : ""}
              </p>
            </div>

            {items.length ? (
              <>
                <div className="space-y-2.5 sm:hidden">
                  {items.map((listing) => (
                    <ListingRow key={listing.id} listing={listing} />
                  ))}
                </div>
                <div className="hidden sm:block">
                  <ListingGrid items={items} />
                </div>
              </>
            ) : (
              <EmptyState
                icon={<Search className="size-6" />}
                title="No matching ads"
                body="Try a broader keyword, adjust price bounds, or switch scope to All India."
              />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {filtersOpen ? (
        <div className="fixed inset-0 z-50 flex justify-center bg-ink/40 backdrop-blur-xs lg:hidden">
          <div className="flex h-full w-full flex-col justify-end">
            <div className="sheet-body overflow-y-auto rounded-t-card bg-surface p-5 shadow-sheet">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold">Filters</h2>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                  className="grid size-11 place-items-center"
                >
                  <X className="size-5" />
                </button>
              </div>
              {filterPanel}
              <button
                type="button"
                className={cn(
                  press,
                  "mt-4 h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                )}
                onClick={() => setFiltersOpen(false)}
              >
                Show {items.length} results
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-9 rounded-control px-3 text-xs font-semibold whitespace-nowrap transition-colors",
        active
          ? "bg-navy text-surface"
          : "border border-line bg-paper text-ink hover:border-navy/40",
      )}
    >
      {children}
    </button>
  );
}
