import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ListingRow } from "@/components/listing-card";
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

  const condition = CONDITIONS.some((item) => item.id === params.cond) ? (params.cond as Condition) : null;
  const items = queryListings(
    listings.filter((listing) => !reported.includes(listing.id)),
    {
    q: params.q,
    category: params.cat || null,
    condition,
    min: asNumber(params.min),
    max: asNumber(params.max),
    sort: params.sort,
    city: params.scope === "all" ? null : city,
  });
  const filtering = Boolean(params.q || params.cat || params.cond || params.min || params.max || params.scope === "all");

  return (
    <div className="min-h-full pb-8">
      <header className="sticky top-0 z-20 border-b border-line bg-paper px-2 py-2">
        <form
          className="flex items-center gap-1"
          onSubmit={(event) => {
            event.preventDefault();
            pushRecent(params.q);
            input.current?.blur();
          }}
        >
          <BackButton />
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-navy" />
            <input
              ref={input}
              value={params.q}
              onChange={(event) => update({ q: event.target.value })}
              placeholder="Search Falcon"
              className={cn(fieldClass, "pr-10 pl-9")}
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
            className={cn(press, "grid size-11 place-items-center rounded-full text-navy")}
          >
            <SlidersHorizontal className="size-5" />
          </button>
        </form>
      </header>

      {!filtering && recent.length ? (
        <div className="px-4 pt-4">
          <p className="mb-2 text-xs font-extrabold tracking-wide text-muted uppercase">Recent</p>
          <div className="flex flex-wrap gap-2">
            {recent.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => update({ q: term })}
                className="h-10 rounded-full border border-line bg-surface px-3 text-sm font-bold"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="space-y-2 px-4 pt-4">
        <p className="text-xs font-extrabold text-muted">
          {items.length} ads · {params.scope === "all" || city === ALL_CITY ? ALL_CITY : city}
          {params.cat ? ` · ${categoryLabel(params.cat)}` : ""}
        </p>
        {items.length ? (
          items.map((listing) => <ListingRow key={listing.id} listing={listing} />)
        ) : (
          <EmptyState
            icon={<Search className="size-7" />}
            title="No matching ads"
            body="Try a shorter word, a wider price, or all of India."
          />
        )}
      </div>

      {filtersOpen ? (
        <div className="fixed inset-0 z-50 flex justify-center bg-ink/40">
          <div className="flex h-full w-full max-w-phone flex-col justify-end">
            <div className="sheet-body overflow-y-auto rounded-t-card bg-surface p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold">Filters</h2>
                <button type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} className="grid size-11 place-items-center">
                  <X className="size-5" />
                </button>
              </div>
              <p className="mb-2 text-sm font-extrabold">Sort</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {(
                  [
                    ["new", "Newest"],
                    ["low", "Price: low"],
                    ["high", "Price: high"],
                  ] as const
                ).map(([key, label]) => (
                  <Chip key={key} active={params.sort === key} onClick={() => update({ sort: key })}>
                    {label}
                  </Chip>
                ))}
              </div>
              <p className="mb-2 text-sm font-extrabold">Where</p>
              <div className="mb-4 flex gap-2">
                <Chip active={params.scope === "city"} onClick={() => update({ scope: "city" })}>
                  {city === ALL_CITY ? ALL_CITY : city}
                </Chip>
                <Chip active={params.scope === "all"} onClick={() => update({ scope: "all" })}>
                  All India
                </Chip>
              </div>
              <p className="mb-2 text-sm font-extrabold">Category</p>
              <div className="mb-4 flex flex-wrap gap-2">
                <Chip active={!params.cat} onClick={() => update({ cat: "" })}>
                  Any
                </Chip>
                {CATEGORIES.map((category) => (
                  <Chip
                    key={category.slug}
                    active={params.cat === category.slug}
                    onClick={() => update({ cat: params.cat === category.slug ? "" : category.slug })}
                  >
                    {category.label}
                  </Chip>
                ))}
              </div>
              <p className="mb-2 text-sm font-extrabold">Condition</p>
              <div className="mb-4 flex flex-wrap gap-2">
                <Chip active={!params.cond} onClick={() => update({ cond: "" })}>
                  Any
                </Chip>
                {CONDITIONS.map((item) => (
                  <Chip
                    key={item.id}
                    active={params.cond === item.id}
                    onClick={() => update({ cond: params.cond === item.id ? "" : item.id })}
                  >
                    {item.label}
                  </Chip>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Min price">
                  <input
                    inputMode="numeric"
                    value={params.min}
                    onChange={(event) => update({ min: event.target.value.replace(/[^\d]/g, "") })}
                    className={fieldClass}
                    placeholder="0"
                  />
                </Field>
                <Field label="Max price">
                  <input
                    inputMode="numeric"
                    value={params.max}
                    onChange={(event) => update({ max: event.target.value.replace(/[^\d]/g, "") })}
                    className={fieldClass}
                    placeholder="Any"
                  />
                </Field>
              </div>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  className={cn(press, "h-12 flex-1 rounded-control border border-line font-extrabold")}
                  onClick={() => update({ cat: "", cond: "", min: "", max: "", sort: "new", scope: "city" })}
                >
                  Clear
                </button>
                <button
                  type="button"
                  className={cn(press, "h-12 flex-1 rounded-control bg-navy font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]")}
                  onClick={() => setFiltersOpen(false)}
                >
                  Show {items.length}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-10 rounded-full px-3.5 text-sm font-extrabold transition-colors",
        active ? "bg-navy text-surface shadow-[0_1px_4px_rgb(8_72_152_/_0.25)]" : "border border-line bg-paper text-ink",
      )}
    >
      {children}
    </button>
  );
}
