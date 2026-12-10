import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Heart,
  MapPin,
  Phone,
  Rocket,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar, BackButton, Field, fieldClass, press } from "@/components/widgets";
import { BROKERS, formatInr, formatPropertyPrice, postedAgo } from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/property/$id")({
  component: PropertyDetailPage,
});

const TIME_SLOTS = ["10:00 AM", "11:30 AM", "02:30 PM", "05:00 PM"];

function PropertyDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const property = useMarket((s) => s.properties.find((p) => p.id === id));
  const saved = useMarket((s) => s.savedProperties.includes(id));
  const toggleSavedProperty = useMarket((s) => s.toggleSavedProperty);
  const bookSiteVisit = useMarket((s) => s.bookSiteVisit);
  const addToCart = useMarket((s) => s.addToCart);
  const featuredFee = useMarket((s) => s.platformSettings.featuredFeeInr);
  const profile = useMarket((s) => s.profile);

  const [photoIdx, setPhotoIdx] = useState(0);
  const [date, setDate] = useState("2026-12-14");
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [mode, setMode] = useState<"in-person" | "video-walkthrough">("in-person");
  const [visitorName, setVisitorName] = useState(profile.name);
  const [visitorPhone, setVisitorPhone] = useState(profile.phone);
  const [bookedId, setBookedId] = useState<string | null>(null);

  if (!property) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <BackButton />
        <p className="py-12 text-center text-sm font-semibold text-muted">
          Property listing not found.
        </p>
      </div>
    );
  }

  const broker = BROKERS[property.brokerId] ?? Object.values(BROKERS)[0];
  const images = property.images.length ? property.images : [MEDIA.estateModernVilla];

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        <div className="mb-4 flex items-center justify-between">
          <BackButton />
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Share property"
              onClick={() => {
                void navigator.clipboard.writeText(window.location.href);
                toast("Property link copied");
              }}
              className={cn(
                press,
                "grid size-11 place-items-center rounded-full border border-line bg-surface",
              )}
            >
              <Share2 className="size-4.5" />
            </button>
            <button
              type="button"
              aria-label={saved ? "Remove saved property" : "Save property"}
              onClick={() => toggleSavedProperty(property.id)}
              className={cn(
                press,
                "grid size-11 place-items-center rounded-full border border-line bg-surface",
              )}
            >
              <Heart className={cn("size-4.5", saved && "fill-navy text-navy")} />
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="relative overflow-hidden rounded-card border border-line bg-surface">
              <img
                src={images[photoIdx] ?? images[0]}
                alt={property.title}
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover sm:h-96"
              />
              {images.length > 1 ? (
                <div className="flex gap-2 border-t border-line bg-surface p-2.5">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setPhotoIdx(i)}
                      className={cn(
                        "h-14 w-20 overflow-hidden rounded-control border-2",
                        photoIdx === i ? "border-navy" : "border-transparent opacity-70",
                      )}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted capitalize">
                <span>{property.type}</span>
                <span aria-hidden="true">·</span>
                <span>{property.intent}</span>
                <span aria-hidden="true">·</span>
                <span>{postedAgo(property.createdAt)}</span>
                {property.verified ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-navy">
                      <ShieldCheck className="size-3.5" /> RERA {property.reraId}
                    </span>
                  </>
                ) : null}
              </div>

              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                {property.title}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-4 text-navy" />
                {property.locality}, {property.city}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted">Price</p>
                  <p className="font-mono text-base font-bold text-navy tabular-nums">
                    {formatPropertyPrice(property)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Built-up / Plot</p>
                  <p className="font-mono text-base font-bold text-ink tabular-nums">
                    {property.areaSqFt.toLocaleString("en-IN")} sq.ft
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Configuration</p>
                  <p className="text-sm font-bold text-ink">
                    {property.bedrooms ? `${property.bedrooms} BHK` : property.type}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Furnishing</p>
                  <p className="text-sm font-bold text-ink capitalize">
                    {property.furnishing === "na" ? "Demarcated Land" : property.furnishing}
                  </p>
                </div>
              </div>

              <h2 className="mt-5 text-sm font-bold text-ink">Property overview</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/90">{property.description}</p>

              <h3 className="mt-5 text-sm font-bold text-ink">Key amenities & specifications</h3>
              <ul className="mt-2 grid grid-cols-2 gap-2 text-xs font-medium text-ink">
                {property.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-brand" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            {/* Site Visit Scheduler */}
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                  <Calendar className="size-4 text-navy" /> Schedule a site visit
                </h2>
                <span className="text-xs font-medium text-muted">Free prototype booking</span>
              </div>

              {bookedId ? (
                <div className="mt-4 space-y-3 rounded-control border border-line bg-brand-soft p-4">
                  <p className="text-sm font-bold text-navy">Site visit confirmed</p>
                  <p className="text-xs text-ink">
                    {date} at {slot} ({mode.replace("-", " ")}) with {broker.name}.
                  </p>
                  <div className="flex gap-2">
                    <Link
                      to="/real-estate"
                      className="inline-flex h-10 items-center justify-center rounded-control bg-navy px-4 text-xs font-semibold text-surface"
                    >
                      Manage visits
                    </Link>
                    <button
                      type="button"
                      onClick={() => setBookedId(null)}
                      className="h-10 rounded-control border border-line bg-surface px-4 text-xs font-semibold text-ink"
                    >
                      Book another
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="mt-4 space-y-3.5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const created = bookSiteVisit({
                      propertyId: property.id,
                      propertyTitle: property.title,
                      brokerName: broker.name,
                      visitorName: visitorName.trim() || "Guest Visitor",
                      visitorPhone: visitorPhone.trim() || "90000 10001",
                      date,
                      slot,
                      mode,
                    });
                    setBookedId(created);
                    toast.success("Site visit scheduled");
                  }}
                >
                  <div className="grid grid-cols-2 gap-1.5 rounded-control border border-line bg-paper p-1">
                    {(
                      [
                        ["in-person", "In-person visit"],
                        ["video-walkthrough", "Video tour"],
                      ] as const
                    ).map(([m, label]) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={cn(
                          "h-9 rounded-lg text-xs font-semibold transition-colors",
                          mode === m ? "bg-surface text-navy shadow-card" : "text-muted",
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <Field label="Preferred date">
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={fieldClass}
                      required
                    />
                  </Field>
                  <div>
                    <p className="mb-1.5 text-sm font-semibold text-ink">Time slot</p>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlot(s)}
                          className={cn(
                            "h-10 rounded-control border font-mono text-xs font-semibold",
                            slot === s
                              ? "border-navy bg-navy text-surface"
                              : "border-line bg-paper text-ink",
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Field label="Your name">
                      <input
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        className={fieldClass}
                        required
                      />
                    </Field>
                    <Field label="Phone">
                      <input
                        value={visitorPhone}
                        onChange={(e) => setVisitorPhone(e.target.value)}
                        className={fieldClass}
                        required
                      />
                    </Field>
                  </div>
                  <button
                    type="submit"
                    className={cn(
                      press,
                      "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                    )}
                  >
                    Confirm site visit
                  </button>
                </form>
              )}
            </div>

            {/* Verified Broker Card */}
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center gap-3">
                <Avatar name={broker.name} />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">{broker.name}</p>
                  <p className="text-xs text-muted">
                    {broker.agencyName} · {broker.closedDeals} closed deals
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{broker.bio}</p>
              <div className="mt-4 flex gap-2">
                <a
                  href={`tel:${broker.phone.replace(/\s/g, "")}`}
                  className={cn(
                    press,
                    "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-control border border-line text-xs font-semibold text-ink",
                  )}
                >
                  <Phone className="size-3.5" /> Call broker
                </a>
                <Link
                  to="/real-estate"
                  className={cn(
                    press,
                    "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-control bg-paper text-xs font-semibold text-navy border border-line",
                  )}
                >
                  <Building2 className="size-3.5" /> All broker units
                </Link>
              </div>
            </div>

            {!property.featured ? (
              <button
                type="button"
                onClick={() => {
                  addToCart("featured-boost", property.id);
                  toast.success("Property spotlight boost added to cart");
                  void navigate({ to: "/account", search: { section: "cart" } });
                }}
                className={cn(
                  press,
                  "flex h-11 w-full items-center justify-center gap-2 rounded-control border border-brand bg-brand-soft text-xs font-semibold text-navy",
                )}
              >
                <Rocket className="size-4" /> Feature this property on Map Discovery (
                {formatInr(featuredFee)})
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
