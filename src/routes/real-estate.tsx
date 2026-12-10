import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  Heart,
  ImagePlus,
  Map as MapIcon,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { OsmDiscoveryMap, OsmLocationPicker } from "@/components/osm-map";
import { Avatar, EmptyState, Field, ScreenHeader, fieldClass, press } from "@/components/widgets";
import {
  ALL_CITY,
  CITIES,
  coordsForCity,
  formatPropertyPrice,
  queryProperties,
  type Furnishing,
  type LandSubtype,
  type OwnershipType,
  type Property,
  type PropertyIntent,
  type PropertyType,
} from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { filesToPhotos } from "@/lib/market/photos";
import {
  createPropertyServer,
  toggleSavePropertyServer,
  updateSiteVisitStatusServer,
} from "@/lib/market/realestate-api";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/real-estate")({ component: RealEstatePage });

function RealEstatePage() {
  const properties = useMarket((s) => s.properties);
  const savedProperties = useMarket((s) => s.savedProperties);
  const siteVisits = useMarket((s) => s.siteVisits);
  const viewer = useMarket((s) => s.viewer);
  const profile = useMarket((s) => s.profile);
  const refreshProperties = useMarket((s) => s.refreshProperties);
  const city = useMarket((s) => s.city);
  const setLocationOpen = useMarket((s) => s.setLocationOpen);

  const [tab, setTab] = useState<"browse" | "brokers" | "visits">("browse");
  const [viewMode, setViewMode] = useState<"split" | "grid">("split");
  const [q, setQ] = useState("");
  const [intent, setIntent] = useState<PropertyIntent | "">("");
  const [propType, setPropType] = useState<PropertyType | "">("");
  const [landSubtype, setLandSubtype] = useState<LandSubtype | "">("");
  const [furnishing, setFurnishing] = useState<Furnishing | "">("");
  const [minBeds, setMinBeds] = useState<number | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("");
  const [postOpen, setPostOpen] = useState(false);

  const filtered = queryProperties(properties, {
    q,
    intent,
    type: propType,
    landSubtype: propType === "land" ? landSubtype : "",
    city: city === ALL_CITY ? undefined : city,
    furnishing,
    minBeds,
    verifiedOnly,
  });

  const mapItems = filtered.length ? filtered : properties;
  const selectedProp =
    mapItems.find((p) => p.id === selectedId) ?? mapItems[0];

  // Aggregate live broker/owner directory directly from published properties
  const brokerGroups = Array.from(
    properties.reduce((map, prop) => {
      const key = `${prop.brokerName}::${prop.brokerPhone}`;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
        existing.verified = existing.verified || prop.verified;
      } else {
        map.set(key, {
          key,
          name: prop.brokerName,
          phone: prop.brokerPhone,
          agency: prop.brokerAgency || "Independent Lister",
          city: prop.city,
          reraId: prop.reraId,
          verified: prop.verified,
          count: 1,
        });
      }
      return map;
    }, new Map<string, { key: string; name: string; phone: string; agency: string; city: string; reraId: string; verified: boolean; count: number }>()),
  ).map(([, value]) => value);

  const handleToggleSave = async (id: string) => {
    if (!viewer.userId) {
      toast.error("Sign in from Account to save properties");
      return;
    }
    try {
      const res = await toggleSavePropertyServer({ data: { propertyId: id } });
      await refreshProperties();
      toast(res.saved ? "Saved property" : "Removed from saved properties");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update saved property");
    }
  };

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
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-navy">
              Residential · Commercial · Plots & Agricultural Land
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
              Falcon Real Estate
            </h1>
            <p className="mt-1 text-sm text-muted">
              OpenStreetMap geographic discovery, admin-verified RERA records, buy/sell/rent/lease
              inventory, and conflict-free site-visit scheduling.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-control border border-line bg-surface p-1">
              {(
                [
                  ["browse", "Explore"],
                  ["brokers", `Brokers (${brokerGroups.length})`],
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
                      ["sell", "Sell"],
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
                      onClick={() => {
                        setPropType(val);
                        if (val !== "land") setLandSubtype("");
                      }}
                    >
                      {label}
                    </FilterChip>
                  ))}
                </div>
                {propType === "land" ? (
                  <select
                    aria-label="Land subtype"
                    value={landSubtype}
                    onChange={(e) => setLandSubtype(e.target.value as LandSubtype | "")}
                    className="h-9 rounded-control border border-line bg-paper px-2.5 text-xs font-semibold text-ink"
                  >
                    <option value="">All land</option>
                    <option value="plot">NA / Residential Plot</option>
                    <option value="agricultural">Agricultural Land</option>
                  </select>
                ) : null}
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
              <EmptyState
                icon={<Building2 className="size-7" />}
                title={`No properties match in ${city}`}
                body="Publish a property listing or reset your filters to explore across India."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setIntent("");
                      setPropType("");
                      setLandSubtype("");
                      setFurnishing("");
                      setMinBeds(null);
                      setVerifiedOnly(false);
                      setQ("");
                    }}
                    className="inline-flex h-11 items-center rounded-control bg-navy px-5 text-xs font-semibold text-surface"
                  >
                    Reset filters
                  </button>
                }
              />
            ) : viewMode === "split" ? (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5 lg:sticky lg:top-20 lg:self-start">
                  <OsmDiscoveryMap
                    properties={mapItems}
                    selected={selectedProp}
                    fallbackCity={city}
                    onSelect={(id) => setSelectedId(id)}
                  />
                  {selectedProp ? (
                    <div className="mt-3 rounded-card border border-line bg-surface p-3.5">
                      <div className="flex gap-3">
                        <img
                          src={selectedProp.images[0] || MEDIA.estateModernVilla}
                          alt={selectedProp.title}
                          referrerPolicy="no-referrer"
                          className="size-20 shrink-0 rounded-control object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-semibold text-muted capitalize">
                            {selectedProp.type}
                            {selectedProp.landSubtype ? ` (${selectedProp.landSubtype})` : ""} ·{" "}
                            {selectedProp.intent} · {selectedProp.city}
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

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:self-start">
                  {filtered.map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      saved={savedProperties.includes(prop.id)}
                      selected={selectedProp?.id === prop.id}
                      onSelect={() => setSelectedId(prop.id)}
                      onToggleSave={() => void handleToggleSave(prop.id)}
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
                    onToggleSave={() => void handleToggleSave(prop.id)}
                  />
                ))}
              </div>
            )}
          </>
        ) : null}

        {tab === "brokers" ? (
          brokerGroups.length === 0 ? (
            <EmptyState
              icon={<Building2 className="size-7" />}
              title="No active brokers or property contacts yet"
              body="Contacts and brokerages appear here as verified properties are listed."
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {brokerGroups.map((broker) => (
                <div
                  key={broker.key}
                  className="flex flex-col justify-between rounded-card border border-line bg-surface p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={broker.name} />
                        <div>
                          <h2 className="text-base font-bold text-ink">{broker.name}</h2>
                          <p className="text-xs font-medium text-muted">
                            {broker.agency} · {broker.city}
                          </p>
                        </div>
                      </div>
                      {broker.verified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy">
                          <ShieldCheck className="size-4" /> RERA Verified
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
                      <span className="text-muted">Active listings</span>
                      <span className="font-mono font-bold text-ink tabular-nums">
                        {broker.count}
                      </span>
                    </div>
                    {broker.reraId ? (
                      <p className="mt-2 font-mono text-[11px] text-muted">
                        RERA Ref: {broker.reraId}
                      </p>
                    ) : null}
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
                        setQ(broker.name);
                      }}
                      className={cn(
                        press,
                        "h-10 flex-1 rounded-control bg-navy text-xs font-semibold text-surface",
                      )}
                    >
                      View listings
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "visits" ? (
          siteVisits.length === 0 ? (
            <EmptyState
              icon={<Calendar className="size-6" />}
              title="No site visits scheduled"
              body="Open any property listing to schedule an in-person or video walkthrough."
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
                      {visit.date} at {visit.slot} · Contact: {visit.brokerName}
                    </p>
                  </div>
                  {visit.status === "scheduled" ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateSiteVisitStatusServer({
                              data: { id: visit.id, status: "cancelled" },
                            });
                            await refreshProperties();
                            toast("Visit cancelled");
                          } catch (err) {
                            toast.error(
                              err instanceof Error ? err.message : "Could not cancel visit",
                            );
                          }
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

      {postOpen ? (
        <PostPropertyModal
          defaultCity={city === ALL_CITY ? profile.city || "Mumbai" : city}
          defaultName={profile.name}
          defaultPhone={profile.phone}
          onClose={() => setPostOpen(false)}
          onCreated={async (id) => {
            await refreshProperties();
            setSelectedId(id);
            setPostOpen(false);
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
            <span>
              {property.type}
              {property.landSubtype ? ` · ${property.landSubtype}` : ""}
            </span>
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
          <p className="text-base font-semibold tracking-tight text-ink tabular-nums">
            {formatPropertyPrice(property)}
          </p>
          <h2 className="line-clamp-2 text-sm font-medium leading-snug text-ink">{property.title}</h2>
          <p className="truncate text-xs text-muted">
            {property.locality}, {property.city}
          </p>
          <p className="text-xs text-muted tabular-nums">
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
  defaultCity,
  defaultName,
  defaultPhone,
  onClose,
  onCreated,
}: {
  defaultCity: string;
  defaultName: string;
  defaultPhone: string;
  onClose: () => void;
  onCreated: (id: string) => Promise<void>;
}) {
  const initialCity = CITIES.includes(defaultCity as (typeof CITIES)[number])
    ? defaultCity
    : "Mumbai";
  const [title, setTitle] = useState("");
  const [type, setType] = useState<PropertyType>("residential");
  const [landSubtype, setLandSubtype] = useState<LandSubtype>("plot");
  const [intent, setIntent] = useState<PropertyIntent>("sell");
  const [ownershipType, setOwnershipType] = useState<OwnershipType>("freehold");
  const [price, setPrice] = useState("");
  const [areaSqFt, setAreaSqFt] = useState("");
  const [bedrooms, setBedrooms] = useState("3");
  const [bathrooms, setBathrooms] = useState("2");
  const [furnishing, setFurnishing] = useState<Furnishing>("semi-furnished");
  const [city, setCity] = useState(initialCity);
  const [locality, setLocality] = useState("");
  const [coords, setCoords] = useState(() => coordsForCity(initialCity));
  const [reraId, setReraId] = useState("");
  const [contactName, setContactName] = useState(defaultName);
  const [contactPhone, setContactPhone] = useState(defaultPhone);
  const [contactAgency, setContactAgency] = useState("");
  const [amenitiesText, setAmenitiesText] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [processingPhotos, setProcessingPhotos] = useState(false);
  const [photoError, setPhotoError] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-xs md:items-center">
      <div className="flex max-h-[90dvh] w-full max-w-xl flex-col rounded-t-card bg-surface shadow-sheet md:rounded-card">
        <div className="flex h-14 items-center justify-between border-b border-line px-5">
          <h2 className="text-base font-bold text-ink">Publish Real Estate Property</h2>
          <button type="button" onClick={onClose} className="grid size-10 place-items-center">
            <X className="size-5" />
          </button>
        </div>
        <form
          className="min-h-0 flex-1 space-y-3.5 overflow-y-auto p-5"
          onSubmit={async (e) => {
            e.preventDefault();
            if (saving || processingPhotos) return;
            const parsedPrice = Number(price);
            const parsedArea = Number(areaSqFt);
            if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
              toast.error("Enter a valid positive price or monthly rent");
              return;
            }
            if (!Number.isFinite(parsedArea) || parsedArea <= 0) {
              toast.error("Enter a valid positive area in sq.ft");
              return;
            }
            if (images.length === 0) {
              toast.error("Upload at least one property photo");
              return;
            }
            setSaving(true);
            try {
              const amenities = amenitiesText
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
                .slice(0, 12);
              const res = await createPropertyServer({
                data: {
                  title: title.trim(),
                  type,
                  landSubtype: type === "land" ? landSubtype : null,
                  intent,
                  price: Math.round(parsedPrice),
                  areaSqFt: Math.round(parsedArea),
                  bedrooms: type === "residential" ? Math.max(0, Number(bedrooms) || 0) : null,
                  bathrooms: type === "land" ? null : Math.max(0, Number(bathrooms) || 0),
                  furnishing: type === "land" ? "na" : furnishing,
                  ownershipType,
                  city,
                  locality: locality.trim(),
                  lat: coords.lat,
                  lng: coords.lng,
                  reraId: reraId.trim(),
                  contactName: contactName.trim(),
                  contactPhone: contactPhone.trim(),
                  contactAgency: contactAgency.trim(),
                  images,
                  amenities,
                  description: description.trim(),
                },
              });
              toast.success("Property published (pending RERA verification if provided)");
              await onCreated(res.id);
            } catch (err) {
              toast.error(err instanceof Error ? err.message : "Could not publish property");
            } finally {
              setSaving(false);
            }
          }}
        >
          <Field label="Property title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunlit 3 BHK Corner Apartment"
              className={fieldClass}
              required
              minLength={5}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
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
            <Field label="Listing intent">
              <select
                value={intent}
                onChange={(e) => setIntent(e.target.value as PropertyIntent)}
                className={fieldClass}
              >
                <option value="sell">Sell</option>
                <option value="buy">Buy Requirement</option>
                <option value="rent">Rent</option>
                <option value="lease">Lease</option>
              </select>
            </Field>
            <Field label="Ownership">
              <select
                value={ownershipType}
                onChange={(e) => setOwnershipType(e.target.value as OwnershipType)}
                className={fieldClass}
              >
                <option value="freehold">Freehold</option>
                <option value="leasehold">Leasehold</option>
                <option value="power-of-attorney">Power of Attorney</option>
                <option value="cooperative">Co-operative</option>
              </select>
            </Field>
          </div>

          {type === "land" ? (
            <Field label="Land subtype">
              <select
                value={landSubtype}
                onChange={(e) => setLandSubtype(e.target.value as LandSubtype)}
                className={fieldClass}
              >
                <option value="plot">NA / Residential / Commercial Plot</option>
                <option value="agricultural">Agricultural Land</option>
              </select>
            </Field>
          ) : null}

          <div className="grid grid-cols-2 gap-3">
            <Field label={intent === "rent" || intent === "lease" ? "Monthly rent / lease (₹)" : "Total price (₹)"}>
              <input
                inputMode="numeric"
                value={price}
                onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ""))}
                placeholder="18500000"
                className={fieldClass}
                required
              />
            </Field>
            <Field label="Area (sq.ft)">
              <input
                inputMode="numeric"
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(e.target.value.replace(/[^\d]/g, ""))}
                placeholder="1650"
                className={fieldClass}
                required
              />
            </Field>
          </div>

          {type !== "land" ? (
            <div className="grid grid-cols-3 gap-2.5">
              {type === "residential" ? (
                <Field label="Bedrooms">
                  <input
                    inputMode="numeric"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value.replace(/[^\d]/g, ""))}
                    className={fieldClass}
                  />
                </Field>
              ) : null}
              <Field label="Bathrooms">
                <input
                  inputMode="numeric"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value.replace(/[^\d]/g, ""))}
                  className={fieldClass}
                />
              </Field>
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

          <div className="grid grid-cols-2 gap-3">
            <Field label="City">
              <select
                value={city}
                onChange={(e) => {
                  const nextCity = e.target.value;
                  setCity(nextCity);
                  setCoords(coordsForCity(nextCity));
                }}
                className={fieldClass}
              >
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Locality / Address">
              <input
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g. Pali Hill, Bandra West"
                className={fieldClass}
                required
                minLength={2}
              />
            </Field>
          </div>

          <OsmLocationPicker
            city={city}
            locality={locality}
            lat={coords.lat}
            lng={coords.lng}
            onChange={setCoords}
          />

          <div className="grid grid-cols-2 gap-3">
            <Field label="Contact person">
              <input
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Full name"
                className={fieldClass}
                required
                minLength={2}
              />
            </Field>
            <Field label="Contact phone">
              <input
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+91 98201 00000"
                className={fieldClass}
                required
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Brokerage / Agency (optional)">
              <input
                value={contactAgency}
                onChange={(e) => setContactAgency(e.target.value)}
                placeholder="Owner or brokerage name"
                className={fieldClass}
              />
            </Field>
            <Field label="RERA Registration ID (optional)">
              <input
                value={reraId}
                onChange={(e) => setReraId(e.target.value)}
                placeholder="Reviewed by Super Admin"
                className={fieldClass}
              />
            </Field>
          </div>

          <Field label="Property photos (upload 1–4 real photos)">
            <div className="space-y-2">
              {images.length > 0 ? (
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((src) => (
                    <div key={src} className="relative size-20 shrink-0">
                      <img src={src} alt="" className="size-20 rounded-control object-cover" />
                      <button
                        type="button"
                        aria-label="Remove photo"
                        onClick={() => setImages((prev) => prev.filter((x) => x !== src))}
                        className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-navy text-surface"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
              <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-control border border-line bg-paper text-xs font-semibold text-ink hover:bg-desk">
                <ImagePlus className="size-4 text-navy" />
                {processingPhotos ? "Preparing photos…" : images.length >= 4 ? "4 photos added" : "Upload from device"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  disabled={processingPhotos || saving || images.length >= 4}
                  onChange={async (ev) => {
                    const files = Array.from(ev.currentTarget.files ?? []);
                    ev.currentTarget.value = "";
                    if (!files.length || processingPhotos) return;
                    setProcessingPhotos(true); setPhotoError("");
                    try {
                      const { photos, skipped, failures } = await filesToPhotos(files, images.length, 4);
                      setImages((prev) => [...prev, ...photos].slice(0, 4));
                      if (failures.length) setPhotoError(`${failures.length} photo(s) could not be read. Use JPEG, PNG or WebP under 30 MB.`);
                      if (skipped) toast("Four photos is the limit");
                    } catch { setPhotoError("Could not prepare photos. Try again."); }
                    finally { setProcessingPhotos(false); }
                  }}
                />
              </label>
            </div>
          </Field>

          {photoError ? <p role="alert" className="text-sm text-red-700">{photoError}</p> : null}
          <p role="status" className="text-xs text-muted">{images.length} of 4 photos ready</p>
          <Field label="Amenities (comma-separated, optional)">
            <input
              value={amenitiesText}
              onChange={(e) => setAmenitiesText(e.target.value)}
              placeholder="e.g. Covered parking, Lift, Rainwater harvesting"
              className={fieldClass}
            />
          </Field>

          <Field label="Description & legal details">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={cn(fieldClass, "h-24 resize-none py-2.5")}
              placeholder="Facing, floor, possession status, water & road access…"
              required
              minLength={15}
            />
          </Field>

          <button
            type="submit"
            disabled={saving || processingPhotos || images.length === 0}
            className={cn(
              press,
              "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
            )}
          >
            {saving ? "Publishing…" : "Publish property"}
          </button>
        </form>
      </div>
    </div>
  );
}
