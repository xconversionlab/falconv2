import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Heart,
  MapPin,
  MessageSquare,
  Phone,
  Rocket,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Avatar, BackButton, Field, fieldClass, press } from "@/components/widgets";
import { formatInr, formatPropertyPrice, postedAgo, type Property } from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { addToPremiumCartServer } from "@/lib/market/premium-api";
import {
  bookSiteVisitServer,
  getPropertyDetailServer,
  submitPropertyEnquiryServer,
  toggleSavePropertyServer,
} from "@/lib/market/realestate-api";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/property/$id")({
  component: PropertyDetailPage,
});

const TIME_SLOTS = ["10:00 AM", "11:30 AM", "02:30 PM", "05:00 PM"] as const;

function localDateIso(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function PropertyDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const localProp = useMarket((s) => s.properties.find((p) => p.id === id));
  const savedLocal = useMarket((s) => s.savedProperties.includes(id));
  const viewer = useMarket((s) => s.viewer);
  const featuredFee = useMarket((s) => s.platformSettings.featuredFeeInr);
  const profile = useMarket((s) => s.profile);
  const refreshProperties = useMarket((s) => s.refreshProperties);
  const refreshPremium = useMarket((s) => s.refreshPremium);

  const [detail, setDetail] = useState<{
    property: Property;
    isOwner: boolean;
    saved: boolean;
    scheduledSlots: Array<{ visit_date: string; slot: string }>;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const today = localDateIso(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [date, setDate] = useState(() => localDateIso(1));
  const [slot, setSlot] = useState<(typeof TIME_SLOTS)[number]>(TIME_SLOTS[0]);
  const [mode, setMode] = useState<"in-person" | "video-walkthrough">("in-person");
  const [visitorName, setVisitorName] = useState(profile.name);
  const [visitorPhone, setVisitorPhone] = useState(profile.phone);
  const [bookedId, setBookedId] = useState<string | null>(null);
  const [busyVisit, setBusyVisit] = useState(false);

  const [enquiryName, setEnquiryName] = useState(profile.name);
  const [enquiryPhone, setEnquiryPhone] = useState(profile.phone);
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [enquirySent, setEnquirySent] = useState(false);
  const [busyEnquiry, setBusyEnquiry] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getPropertyDetailServer({ data: { id } })
      .then((res) => {
        if (active && res) setDetail(res);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const property = detail?.property ?? localProp;
  const saved = detail?.saved ?? savedLocal;
  const isOwner = detail?.isOwner ?? (Boolean(viewer.userId) && property?.ownerUserId === viewer.userId);
  const takenSlots = new Set(
    (detail?.scheduledSlots ?? [])
      .filter((s) => s.visit_date === date)
      .map((s) => s.slot),
  );

  if (loading && !property) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <BackButton />
        <p className="py-12 text-center text-sm text-muted">Loading property details…</p>
      </div>
    );
  }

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
              onClick={async () => {
                if (!viewer.userId) {
                  toast.error("Sign in from Account to save properties");
                  return;
                }
                try {
                  const res = await toggleSavePropertyServer({ data: { propertyId: property.id } });
                  setDetail((prev) => (prev ? { ...prev, saved: res.saved } : prev));
                  await refreshProperties();
                  toast(res.saved ? "Saved property" : "Removed from saved properties");
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Could not update saved state");
                }
              }}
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
                      key={`${src}-${i}`}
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
                <span>
                  {property.type}
                  {property.landSubtype ? ` (${property.landSubtype})` : ""}
                </span>
                <span aria-hidden="true">·</span>
                <span>{property.intent}</span>
                <span aria-hidden="true">·</span>
                <span>{property.ownershipType.replace(/-/g, " ")}</span>
                <span aria-hidden="true">·</span>
                <span>{postedAgo(property.createdAt)}</span>
                {property.verified && property.reraId ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-navy">
                      <ShieldCheck className="size-3.5" /> RERA Verified ({property.reraId})
                    </span>
                  </>
                ) : property.reraId ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-muted">RERA Pending Verification ({property.reraId})</span>
                  </>
                ) : null}
              </div>

              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                {property.title}
              </h1>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="size-4 text-navy" />
                  {property.locality}, {property.city}
                </p>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${property.lat}&mlon=${property.lng}#map=16/${property.lat}/${property.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-navy hover:underline"
                >
                  {property.lat.toFixed(4)}, {property.lng.toFixed(4)}
                  <ExternalLink className="size-3" />
                </a>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted">Price</p>
                  <p className="font-mono text-base font-bold text-navy tabular-nums">
                    {formatPropertyPrice(property)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Area</p>
                  <p className="font-mono text-base font-bold text-ink tabular-nums">
                    {property.areaSqFt.toLocaleString("en-IN")} sq.ft
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Configuration</p>
                  <p className="text-sm font-bold text-ink capitalize">
                    {property.bedrooms
                      ? `${property.bedrooms} BHK${property.bathrooms ? ` · ${property.bathrooms} Bath` : ""}`
                      : property.landSubtype || property.type}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Furnishing</p>
                  <p className="text-sm font-bold text-ink capitalize">
                    {property.furnishing === "na" ? "Land parcel" : property.furnishing}
                  </p>
                </div>
              </div>

              <h2 className="mt-5 text-sm font-bold text-ink">Property overview</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/90">{property.description}</p>

              {property.amenities.length > 0 ? (
                <>
                  <h3 className="mt-5 text-sm font-bold text-ink">Key amenities & specifications</h3>
                  <ul className="mt-2 grid grid-cols-2 gap-2 text-xs font-medium text-ink">
                    {property.amenities.map((a) => (
                      <li key={a} className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 shrink-0 text-brand" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>

            {/* Direct Property Enquiry */}
            <div className="rounded-card border border-line bg-surface p-5">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <MessageSquare className="size-4 text-navy" /> Send Property Enquiry
              </h2>
              {enquirySent ? (
                <p className="mt-3 rounded-control bg-brand-soft p-3 text-xs font-semibold text-navy">
                  Your enquiry has been sent to {property.brokerName}.
                </p>
              ) : (
                <form
                  className="mt-3 space-y-3"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!viewer.userId) {
                      toast.error("Sign in from Account to send enquiries");
                      return;
                    }
                    setBusyEnquiry(true);
                    try {
                      await submitPropertyEnquiryServer({
                        data: {
                          propertyId: property.id,
                          senderName: enquiryName.trim(),
                          senderPhone: enquiryPhone.trim(),
                          message: enquiryMessage.trim(),
                        },
                      });
                      setEnquirySent(true);
                      toast.success("Enquiry recorded");
                    } catch (err) {
                      toast.error(err instanceof Error ? err.message : "Could not send enquiry");
                    } finally {
                      setBusyEnquiry(false);
                    }
                  }}
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    <Field label="Your name">
                      <input
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        className={fieldClass}
                        required
                        minLength={2}
                      />
                    </Field>
                    <Field label="Phone">
                      <input
                        value={enquiryPhone}
                        onChange={(e) => setEnquiryPhone(e.target.value)}
                        className={fieldClass}
                        required
                      />
                    </Field>
                  </div>
                  <Field label="Question for owner / broker">
                    <textarea
                      value={enquiryMessage}
                      onChange={(e) => setEnquiryMessage(e.target.value)}
                      placeholder="Ask about title papers, possession timeline, or lease terms…"
                      className={cn(fieldClass, "h-20 resize-none py-2")}
                      required
                      minLength={8}
                    />
                  </Field>
                  <button
                    type="submit"
                    disabled={busyEnquiry}
                    className={cn(
                      press,
                      "h-10 rounded-control bg-navy px-5 text-xs font-semibold text-surface",
                    )}
                  >
                    {busyEnquiry ? "Sending…" : "Send enquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            {/* Site Visit Scheduler */}
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                  <Calendar className="size-4 text-navy" /> Schedule a site visit
                </h2>
                <span className="text-xs font-medium text-muted capitalize">
                  {property.status}
                </span>
              </div>

              {bookedId ? (
                <div className="mt-4 space-y-3 rounded-control border border-line bg-brand-soft p-4">
                  <p className="text-sm font-bold text-navy">Site visit confirmed</p>
                  <p className="text-xs text-ink">
                    {date} at {slot} ({mode.replace("-", " ")}) with {property.brokerName}.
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
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!viewer.userId) {
                      toast.error("Sign in from Account to book a site visit");
                      return;
                    }
                    setBusyVisit(true);
                    try {
                      const created = await bookSiteVisitServer({
                        data: {
                          propertyId: property.id,
                          visitorName: visitorName.trim(),
                          visitorPhone: visitorPhone.trim(),
                          date,
                          slot,
                          mode,
                        },
                      });
                      setBookedId(created.id);
                      const refreshed = await getPropertyDetailServer({ data: { id: property.id } });
                      if (refreshed) setDetail(refreshed);
                      await refreshProperties();
                      toast.success("Site visit scheduled");
                    } catch (err) {
                      toast.error(err instanceof Error ? err.message : "Could not book visit");
                    } finally {
                      setBusyVisit(false);
                    }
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
                  <Field label="Preferred future date">
                    <input
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={fieldClass}
                      required
                    />
                  </Field>
                  <div>
                    <p className="mb-1.5 text-sm font-semibold text-ink">Available time slots</p>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((s) => {
                        const taken = takenSlots.has(s);
                        return (
                          <button
                            key={s}
                            type="button"
                            disabled={taken}
                            onClick={() => setSlot(s)}
                            className={cn(
                              "h-10 rounded-control border font-mono text-xs font-semibold",
                              taken
                                ? "cursor-not-allowed border-line bg-desk text-muted line-through"
                                : slot === s
                                  ? "border-navy bg-navy text-surface"
                                  : "border-line bg-paper text-ink",
                            )}
                          >
                            {taken ? `${s} (Booked)` : s}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Field label="Your name">
                      <input
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        className={fieldClass}
                        required
                        minLength={2}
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
                    disabled={busyVisit || takenSlots.has(slot)}
                    className={cn(
                      press,
                      "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                    )}
                  >
                    {busyVisit ? "Confirming…" : "Confirm site visit"}
                  </button>
                </form>
              )}
            </div>

            {/* Contact / Lister Card */}
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center gap-3">
                <Avatar name={property.brokerName} />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">{property.brokerName}</p>
                  <p className="text-xs text-muted">
                    {property.brokerAgency || "Direct Property Lister"} · {property.city}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <a
                  href={`tel:${property.brokerPhone.replace(/\s/g, "")}`}
                  className={cn(
                    press,
                    "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-control border border-line text-xs font-semibold text-ink",
                  )}
                >
                  <Phone className="size-3.5" /> Call {property.brokerPhone}
                </a>
                <Link
                  to="/real-estate"
                  className={cn(
                    press,
                    "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-control border border-line bg-paper text-xs font-semibold text-navy",
                  )}
                >
                  <Building2 className="size-3.5" /> Browse properties
                </Link>
              </div>
            </div>

            {(isOwner || viewer.isAdmin) && !property.featured ? (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await addToPremiumCartServer({
                      data: { planId: "featured-boost", targetListingId: property.id },
                    });
                    await refreshPremium();
                    toast.success("Property spotlight boost added to cart");
                    void navigate({ to: "/account", search: { section: "cart" } });
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Could not add boost");
                  }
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
