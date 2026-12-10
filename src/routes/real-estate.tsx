import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  Heart,
  Map as MapIcon,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar, EmptyState, Field, ScreenHeader, fieldClass, press } from "@/components/widgets";
import {
  ALL_CITY,
  BROKERS,
  CITIES,
  formatPropertyPrice,
  queryProperties,
  type Furnishing,
  type Property,
  type PropertyIntent,
  type PropertyType,
} from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/real-estate")({ component: RealEstatePage });

function RealEstatePage() {
  const properties = useMarket((s) => s.properties);
  const savedProperties = useMarket((s) => s.savedProperties);
  const toggleSavedProperty = useMarket((s) => s.toggleSavedProperty);
  const siteVisits = useMarket((s) => s.siteVisits);
  const updateSiteVisitStatus = useMarket((s) => s.updateSiteVisitStatus);
  const addProperty = useMarket((s) => s.addProperty);
  const city = useMarket((s) => s.city);
  const setLocationOpen = useMarket((s) => s.setLocationOpen);

  const [tab, setTab] = useState<"browse" | "brokers" | "visits">("browse");
  const [viewMode, setViewMode] = useState<"split" | "grid">("split");
  const [q, setQ] = useState("");
  const [intent, setIntent] = useState<PropertyIntent | "">("");
  const [propType, setPropType] = useState<PropertyType | "">("");
  const [furnishing, setFurnishing] = useState<Furnishing | "">("");
  const [minBeds, setMinBeds] = useState<number | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(properties[0]?.id ?? "");
  const [postOpen, setPostOpen] = useState(false);

  const filtered = queryProperties(properties, {
    q,
    intent,
    type: propType,
    city: city === ALL_CITY ? undefined : city,
    furnishing,
    minBeds,
    verifiedOnly,
  });

  // Fallback to all cities on map if current city filter has 0 properties
  const mapItems = filtered.length ? filtered : queryProperties(properties, { intent, type: propType });
  const selectedProp =
    mapItems.find((p) => p.id === selectedId) ?? mapItems[0] ?? properties[0];

  return (
    <div className="min-h-full">
      <div className="md:hidden">
        <ScreenHeader
          title="Falcon Real Estate"
          right={
            <button
              type="button"
              onClick={() => setPostOpen(true)}
              className="inline-flex h-9 items-center gap-1 rounded-control bg-navy px-3 text-xs font-semibold text-surface"
            >
              <Plus className="size-3.5" /> List
            </button>
          }
        />
      </div>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-5 md:px-6 md:py-8">
        {/* Top Summary & Tab Switch */}
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-navy">
              Residential · Commercial · Land · Prototype Inventory
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Falcon Real Estate
            </h1>
            <p className="mt-1 text-sm text-muted">
              Verified listings, interactive city map discovery, RERA broker profiles, and instant
              site-visit scheduling.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-control border border-line bg-surface p-1">
              {(
                [
                  ["browse", "Explore"],
                  ["brokers", "Brokers"],
                  ["visits", `Visits (${siteVisits.length})`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={cn(
                    "h-9 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-colors",
                    tab === id ? "bg-navy text-surface" : "text-muted hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPostOpen(true)}
              className={cn(
                press,
                "hidden h-11 items-center gap-1.5 rounded-control bg-navy px-4 text-sm font-semibold text-surface md:inline-flex",
              )}
            >
              <Plus className="size-4" /> List property
            </button>
          </div>
        </div>

        {tab === "browse" ? (
          <>
            {/* Filter Toolbar */}
            <div className="space-y-3 rounded-card border border-line bg-surface p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-navy" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search locality, project, RERA ID, or city…"
                    className={cn(fieldClass, "pl-10")}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setLocationOpen(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-control border border-line bg-paper px-3.5 text-xs font-semibold text-ink whitespace-nowrap"
                >
                  <MapPin className="size-4 text-navy" />
                  {city}
                </button>
                <div className="flex rounded-control border border-line bg-paper p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("split")}
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold",
                      viewMode === "split" ? "bg-surface text-navy shadow-card" : "text-muted",
                    )}
                  >
                    <MapIcon className="size-3.5" /> Map + List
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold",
                      viewMode === "grid" ? "bg-surface text-navy shadow-card" : "text-muted",
                    )}
                  >
                    <Building2 className="size-3.5" /> Grid
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["", "All intents"],
                      ["buy", "Buy"],
                      ["rent", "Rent"],
                      ["lease", "Lease"],
                    ] as const
                  ).map(([val, label]) => (
                    <FilterChip key={label} active={intent === val} onClick={() => setIntent(val)}>
                      {label}
                    </FilterChip>
                  ))}
                </div>
                <span className="text-line" aria-hidden="true">
                  |
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["", "All types"],
                      ["residential", "Residential"],
                      ["commercial", "Commercial"],
                      ["land", "Land"],
                    ] as const
                  ).map(([val, label]) => (
                    <FilterChip
                      key={label}
                      active={propType === val}
                      onClick={() => setPropType(val)}
                    >
                      {label}
                    </FilterChip>
                  ))}
                </div>
                <span className="text-line" aria-hidden="true">
                  |
                </span>
                <select
                  aria-label="Minimum bedrooms"
                  value={minBeds ?? ""}
                  onChange={(e) => setMinBeds(e.target.value ? Number(e.target.value) : null)}
                  className="h-9 rounded-control border border-line bg-paper px-2.5 text-xs font-semibold text-ink"
                >
                  <option value="">Any BHK</option>
                  <option value="2">2+ BHK</option>
                  <option value="3">3+ BHK</option>
                  <option value="4">4+ BHK</option>
                </select>
                <select
                  aria-label="Furnishing"
                  value={furnishing}
                  onChange={(e) => setFurnishing(e.target.value as Furnishing | "")}
                  className="h-9 rounded-control border border-line bg-paper px-2.5 text-xs font-semibold text-ink"
                >
                  <option value="">Any furnishing</option>
                  <option value="furnished">Furnished</option>
                  <option value="semi-furnished">Semi-furnished</option>
                  <option value="unfurnished">Unfurnished</option>
                </select>
                <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-control border border-line bg-paper px-3 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="size-3.5 accent-navy"
                  />
                  RERA verified
                </label>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-card border border-line bg-surface p-6 text-sm text-muted">
                No properties match your filters in {city}.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIntent("");
                    setPropType("");
                    setFurnishing("");
                    setMinBeds(null);
                    setVerifiedOnly(false);
                    setQ("");
                  }}
                  className="font-semibold text-navy underline"
                >
                  Reset filters
                </button>
              </div>
            ) : null}

            {viewMode === "split" ? (
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Interactive Map Discovery */}
                <div className="space-y-3 lg:col-span-5 lg:sticky lg:top-20 lg:self-start">
                  <div className="relative overflow-hidden rounded-card border border-line bg-[#edf3f8]">
                    <div className="flex items-center justify-between border-b border-line bg-surface/90 px-4 py-2.5 text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-navy">
                        <Compass className="size-4" /> Map Discovery
                      </span>
                      <span className="font-mono text-muted tabular-nums">
                        {mapItems.length} pinned
                      </span>
                    </div>

                    <div className="relative aspect-square w-full sm:aspect-4/3">
                      {/* Stylized India / Metro Grid SVG Map */}
                      <svg
                        viewBox="0 0 100 100"
                        className="h-full w-full"
                        role="img"
                        aria-label="Interactive property discovery map"
                      >
                        <defs>
                          <pattern id="mapgrid" width="10" height="10" patternUnits="userSpaceOnUse">
                            <path
                              d="M 10 0 L 0 0 0 10"
                              fill="none"
                              stroke="#d7e2ec"
                              strokeWidth="0.3"
                            />
                          </pattern>
                        </defs>
                        <rect width="100" height="100" fill="url(#mapgrid)" />
                        {/* Abstract coastline & corridors */}
                        <path
                          d="M 38 10 L 58 14 L 74 28 L 78 46 L 62 66 L 51 90 L 42 88 L 32 68 L 22 52 L 24 30 Z"
                          fill="#ffffff"
                          stroke="#c5d4e2"
                          strokeWidth="0.8"
                        />
                        <path
                          d="M 43 26 L 24 58 L 46 74 L 54 79 L 51 62 L 43 26"
                          fill="none"
                          stroke="#0099b8"
                          strokeOpacity="0.25"
                          strokeWidth="0.6"
                          strokeDasharray="1.5 1.5"
                        />
                        <text x="44" y="21" fontSize="2.8" fill="#55657a" fontWeight="600">
                          Delhi NCR
                        </text>
                        <text x="15" y="57" fontSize="2.8" fill="#55657a" fontWeight="600">
                          Mumbai
                        </text>
                        <text x="29" y="65" fontSize="2.8" fill="#55657a" fontWeight="600">
                          Pune
                        </text>
                        <text x="53" y="60" fontSize="2.8" fill="#55657a" fontWeight="600">
                          Hyderabad
                        </text>
                        <text x="41" y="80" fontSize="2.8" fill="#55657a" fontWeight="600">
                          Bengaluru
                        </text>
                        <text x="56" y="81" fontSize="2.8" fill="#55657a" fontWeight="600">
                          Chennai
                        </text>
                      </svg>

                      {mapItems.map((prop) => {
                        const active = selectedProp?.id === prop.id;
                        return (
                          <button
                            key={prop.id}
                            type="button"
                            onClick={() => setSelectedId(prop.id)}
                            style={{ left: `${prop.mapX}%`, top: `${prop.mapY}%` }}
                            className={cn(
                              "absolute -translate-x-1/2 -translate-y-1/2 rounded-control px-2 py-1 font-mono text-[11px] font-semibold shadow-card transition-transform",
                              active
                                ? "z-20 scale-110 bg-navy text-surface ring-2 ring-surface"
                                : "z-10 border border-line bg-surface text-ink hover:z-20 hover:scale-105",
                            )}
                          >
                            {formatPropertyPrice(prop)}
                          </button>
                        );
                      })}
                    </div>

                    {selectedProp ? (
                      <div className="border-t border-line bg-surface p-3.5">
                        <div className="flex gap-3">
                          <img
                            src={selectedProp.images[0]}
                            alt={selectedProp.title}
                            referrerPolicy="no-referrer"
                            className="size-20 shrink-0 rounded-control object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-muted capitalize">
                              {selectedProp.type} · {selectedProp.intent} · {selectedProp.city}
                            </p>
                            <p className="font-mono text-base font-bold text-navy tabular-nums">
                              {formatPropertyPrice(selectedProp)}
                            </p>
                            <p className="truncate text-sm font-semibold text-ink">
                              {selectedProp.title}
                            </p>
                            <Link
                              to="/property/$id"
                              params={{ id: selectedProp.id }}
                              className="mt-1 inline-block text-xs font-bold text-navy underline"
                            >
                              View details & book site visit
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Property List */}
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                  {(filtered.length ? filtered : properties).map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      saved={savedProperties.includes(prop.id)}
                      selected={selectedProp?.id === prop.id}
                      onSelect={() => setSelectedId(prop.id)}
                      onToggleSave={() => toggleSavedProperty(prop.id)}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    saved={savedProperties.includes(prop.id)}
                    selected={false}
                    onSelect={() => setSelectedId(prop.id)}
                    onToggleSave={() => toggleSavedProperty(prop.id)}
                  />
                ))}
              </div>
            )}
          </>
        ) : null}

        {tab === "brokers" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {Object.values(BROKERS).map((broker) => {
              const count = properties.filter((p) => p.brokerId === broker.id).length;
              return (
                <div
                  key={broker.id}
                  className="flex flex-col justify-between rounded-card border border-line bg-surface p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={broker.name} />
                        <div>
                          <h2 className="text-base font-bold text-ink">{broker.name}</h2>
                          <p className="text-xs font-medium text-muted">
                            {broker.agencyName} · {broker.city}
                          </p>
                        </div>
                      </div>
                      {broker.verified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy">
                          <ShieldCheck className="size-4" /> RERA Verified
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{broker.bio}</p>
                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-xs">
                      <div>
                        <p className="text-muted">Rating</p>
                        <p className="font-mono font-bold text-ink tabular-nums">
                          {broker.rating} / 5.0
                        </p>
                      </div>
                      <div>
                        <p className="text-muted">Closed deals</p>
                        <p className="font-mono font-bold text-ink tabular-nums">
                          {broker.closedDeals}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted">Live units</p>
                        <p className="font-mono font-bold text-ink tabular-nums">{count}</p>
                      </div>
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-muted">
                      RERA Reg: {broker.reraReg}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <a
                      href={`tel:${broker.phone.replace(/\s/g, "")}`}
                      className={cn(
                        press,
                        "inline-flex h-10 flex-1 items-center justify-center rounded-control border border-line text-xs font-semibold text-ink",
                      )}
                    >
                      Call {broker.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setTab("browse");
                        setQ(broker.city);
                      }}
                      className={cn(
                        press,
                        "h-10 flex-1 rounded-control bg-navy text-xs font-semibold text-surface",
                      )}
                    >
                      View {broker.city} listings
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}

        {tab === "visits" ? (
          siteVisits.length === 0 ? (
            <EmptyState
              icon={<Calendar className="size-6" />}
              title="No site visits scheduled"
              body="Open any property listing to schedule an in-person or video walkthrough with its verified broker."
            />
          ) : (
            <div className="space-y-3">
              {siteVisits.map((visit) => (
                <div
                  key={visit.id}
                  className="flex flex-col justify-between gap-4 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-semibold text-muted capitalize">
                      {visit.mode.replace("-", " ")} ·{" "}
                      <span
                        className={cn(
                          visit.status === "scheduled"
                            ? "text-navy"
                            : visit.status === "completed"
                              ? "text-emerald-700"
                              : "text-red-700",
                        )}
                      >
                        {visit.status}
                      </span>
                    </p>
                    <Link
                      to="/property/$id"
                      params={{ id: visit.propertyId }}
                      className="mt-0.5 block text-base font-bold text-ink hover:underline"
                    >
                      {visit.propertyTitle}
                    </Link>
                    <p className="mt-1 font-mono text-xs text-muted tabular-nums">
                      {visit.date} at {visit.slot} · Broker: {visit.brokerName}
                    </p>
                  </div>
                  {visit.status === "scheduled" ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateSiteVisitStatus(visit.id, "completed");
                          toast.success("Visit marked completed");
                        }}
                        className="inline-flex h-10 items-center gap-1.5 rounded-control bg-navy px-3.5 text-xs font-semibold text-surface"
                      >
                        <CheckCircle2 className="size-3.5" /> Mark visited
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateSiteVisitStatus(visit.id, "cancelled");
                          toast("Visit cancelled");
                        }}
                        className="h-10 rounded-control border border-line px-3.5 text-xs font-semibold text-muted hover:text-ink"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )
        ) : null}
      </div>

      {/* Post Property Modal */}
      {postOpen ? (
        <PostPropertyModal
          onClose={() => setPostOpen(false)}
          onSubmit={(draft) => {
            const id = addProperty(draft);
            setSelectedId(id);
            setPostOpen(false);
            toast.success("Prototype property published");
          }}
        />
      ) : null}
    </div>
  );
}

function PropertyCard({
  property,
  saved,
  selected,
  onSelect,
  onToggleSave,
}: {
  property: Property;
  saved: boolean;
  selected: boolean;
  onSelect: () => void;
  onToggleSave: () => void;
}) {
  return (
    <article
      className={cn(
        "card-elevated group relative overflow-hidden rounded-card border bg-surface",
        selected ? "border-navy ring-1 ring-navy/20" : "border-line",
      )}
    >
      <Link to="/property/$id" params={{ id: property.id }} onClick={onSelect} className="block">
        <div className="relative aspect-4/3 overflow-hidden bg-brand-soft">
          <img
            src={property.images[0] || MEDIA.estateModernVilla}
            alt={property.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <div className="space-y-1.5 p-4">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-muted capitalize">
            <span>{property.type}</span>
            <span aria-hidden="true">·</span>
            <span>{property.intent}</span>
            {property.verified ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-navy">RERA Verified</span>
              </>
            ) : null}
            {property.featured ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-brand">Featured</span>
              </>
            ) : null}
          </div>
          <p className="font-mono text-lg font-bold text-ink tabular-nums">
            {formatPropertyPrice(property)}
          </p>
          <h2 className="line-clamp-1 text-sm font-bold text-ink">{property.title}</h2>
          <p className="truncate text-xs text-muted">
            {property.locality}, {property.city}
          </p>
          <p className="font-mono text-xs text-muted tabular-nums">
            {property.areaSqFt.toLocaleString("en-IN")} sq.ft
            {property.bedrooms ? ` · ${property.bedrooms} BHK` : ""}
            {property.furnishing !== "na" ? ` · ${property.furnishing}` : ""}
          </p>
        </div>
      </Link>
      <button
        type="button"
        aria-label={saved ? "Remove saved property" : "Save property"}
        onClick={onToggleSave}
        className={cn(
          press,
          "absolute top-2.5 right-2.5 grid size-10 place-items-center rounded-full bg-surface/95 shadow-card backdrop-blur-sm",
        )}
      >
        <Heart className={cn("size-4.5", saved && "fill-navy text-navy")} />
      </button>
    </article>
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

function PostPropertyModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (draft: {
    title: string;
    type: PropertyType;
    intent: PropertyIntent;
    price: number;
    areaSqFt: number;
    bedrooms: number | null;
    bathrooms: number | null;
    furnishing: Furnishing;
    city: string;
    locality: string;
    mapX: number;
    mapY: number;
    reraId: string;
    brokerId: string;
    images: string[];
    amenities: string[];
    description: string;
  }) => void;
}) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<PropertyType>("residential");
  const [intent, setIntent] = useState<PropertyIntent>("buy");
  const [price, setPrice] = useState("18500000");
  const [areaSqFt, setAreaSqFt] = useState("1650");
  const [bedrooms, setBedrooms] = useState("3");
  const [city, setCity] = useState("Mumbai");
  const [locality, setLocality] = useState("Worli Sea Face");
  const [furnishing, setFurnishing] = useState<Furnishing>("semi-furnished");
  const [description, setDescription] = useState("");

  const imageMap: Record<PropertyType, string> = {
    residential: MEDIA.estateModernVilla,
    commercial: MEDIA.estateCommercialTower,
    land: MEDIA.estateLandPlot,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-xs md:items-center">
      <div className="flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-card bg-surface shadow-sheet md:rounded-card">
        <div className="flex h-14 items-center justify-between border-b border-line px-5">
          <h2 className="text-base font-bold text-ink">List a property (Prototype)</h2>
          <button type="button" onClick={onClose} className="grid size-10 place-items-center">
            <X className="size-5" />
          </button>
        </div>
        <form
          className="min-h-0 flex-1 space-y-3.5 overflow-y-auto p-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (title.trim().length < 5) {
              toast("Enter a descriptive property title");
              return;
            }
            onSubmit({
              title: title.trim(),
              type,
              intent,
              price: Math.max(1000, Number(price) || 1000000),
              areaSqFt: Math.max(100, Number(areaSqFt) || 1000),
              bedrooms: type === "residential" ? Number(bedrooms) || 2 : null,
              bathrooms: type === "land" ? null : 2,
              furnishing: type === "land" ? "na" : furnishing,
              city,
              locality: locality.trim() || city,
              mapX: 30 + Math.floor(Math.random() * 35),
              mapY: 30 + Math.floor(Math.random() * 45),
              reraId: `DEMO-${Math.floor(10000 + Math.random() * 89999)}`,
              brokerId: "b_aravind",
              images: [imageMap[type]],
              amenities: ["Verified title", "Dedicated parking", "24x7 security"],
              description:
                description.trim() ||
                "Prototype property listing submitted via Falcon Real Estate board.",
            });
          }}
        >
          <Field label="Property title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunlit 3 BHK Corner Apartment"
              className={fieldClass}
              required
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Category">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className={fieldClass}
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="land">Land</option>
              </select>
            </Field>
            <Field label="Intent">
              <select
                value={intent}
                onChange={(e) => setIntent(e.target.value as PropertyIntent)}
                className={fieldClass}
              >
                <option value="buy">Sell / Buy</option>
                <option value="rent">Rent</option>
                <option value="lease">Lease</option>
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label={intent === "buy" ? "Price (₹)" : "Monthly rent / lease (₹)"}>
              <input
                inputMode="numeric"
                value={price}
                onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ""))}
                className={fieldClass}
                required
              />
            </Field>
            <Field label="Area (sq.ft)">
              <input
                inputMode="numeric"
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(e.target.value.replace(/[^\d]/g, ""))}
                className={fieldClass}
                required
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="City">
              <select value={city} onChange={(e) => setCity(e.target.value)} className={fieldClass}>
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Locality">
              <input
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className={fieldClass}
                required
              />
            </Field>
          </div>
          {type !== "land" ? (
            <div className="grid grid-cols-2 gap-3">
              {type === "residential" ? (
                <Field label="Bedrooms (BHK)">
                  <input
                    inputMode="numeric"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value.replace(/[^\d]/g, ""))}
                    className={fieldClass}
                  />
                </Field>
              ) : (
                <div />
              )}
              <Field label="Furnishing">
                <select
                  value={furnishing}
                  onChange={(e) => setFurnishing(e.target.value as Furnishing)}
                  className={fieldClass}
                >
                  <option value="furnished">Furnished</option>
                  <option value="semi-furnished">Semi-furnished</option>
                  <option value="unfurnished">Unfurnished</option>
                </select>
              </Field>
            </div>
          ) : null}
          <Field label="Highlights & description">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={cn(fieldClass, "h-24 resize-none py-2.5")}
              placeholder="Orientation, possession status, access roads, amenities…"
            />
          </Field>
          <button
            type="submit"
            className={cn(
              press,
              "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
            )}
          >
            Publish to Real Estate board
          </button>
        </form>
      </div>
    </div>
  );
}
