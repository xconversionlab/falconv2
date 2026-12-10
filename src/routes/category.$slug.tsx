import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ListingGrid } from "@/components/listing-card";
import { CategoryIcon, EmptyState, ScreenHeader } from "@/components/widgets";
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

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const known = CATEGORIES.some((category) => category.slug === slug);
  const listings = useMarket((state) => state.listings);
  const reported = useMarket((state) => state.reported);
  const city = useMarket((state) => state.city);
  const [sort, setSort] = useState<SortKey>("new");
  const [condition, setCondition] = useState<Condition | "">("");
  const items = queryListings(
    listings.filter((listing) => !reported.includes(listing.id)),
    {
      category: slug,
      city: city === ALL_CITY ? null : city,
      sort,
      condition: condition || null,
    },
  );

  if (!known) {
    return (
      <div className="mx-auto max-w-5xl">
        <ScreenHeader title="Category" />
        <EmptyState
          icon={<CategoryIcon slug="mobiles" className="size-7" />}
          title="No such category"
          body="Pick a category from the marketplace home."
        />
      </div>
    );
  }

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader title={categoryLabel(slug)} />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="hidden text-2xl font-semibold tracking-tight text-ink md:block">{categoryLabel(slug)}</h1>
            <p className="text-xs font-medium text-muted">
              {city === ALL_CITY ? "All India" : city} · {items.length} ads
            </p>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            <FilterChip active={sort === "new"} onClick={() => setSort("new")}>
              Newest
            </FilterChip>
            <FilterChip active={sort === "low"} onClick={() => setSort("low")}>
              Price ↑
            </FilterChip>
            <FilterChip active={sort === "high"} onClick={() => setSort("high")}>
              Price ↓
            </FilterChip>
            {CONDITIONS.map((item) => (
              <FilterChip
                key={item.id}
                active={condition === item.id}
                onClick={() => setCondition((current) => (current === item.id ? "" : item.id))}
              >
                {item.label}
              </FilterChip>
            ))}
          </div>
        </div>

        <div className="mt-4">
          {items.length ? (
            <ListingGrid items={items} />
          ) : (
            <EmptyState
              icon={<CategoryIcon slug={slug} className="size-7" />}
              title="No ads here"
              body="Try another condition, or switch your city filter."
            />
          )}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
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
        "h-10 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors",
        active
          ? "bg-navy text-surface"
          : "border border-line bg-surface text-ink hover:bg-paper",
      )}
    >
      {children}
    </button>
  );
}
