import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { CategoryIcon, Field, ScreenHeader, fieldClass, press } from "@/components/widgets";
import {
  CATEGORIES,
  CITIES,
  CONDITIONS,
  PHOTO_LIBRARY,
  type Condition,
  type Kind,
} from "@/lib/market/catalog";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { DEMO_MODE } from "@/lib/market/demo";
import { getListingDetail, saveListing } from "@/lib/market/marketplace-api";
import { filesToPhotos } from "@/lib/market/photos";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sell")({
  validateSearch: (search: Record<string, unknown>) => ({
    edit: typeof search.edit === "string" ? search.edit : "",
  }),
  component: SellPage,
});

const STEPS = ["Category", "Details", "Place", "Photos"];

function SellPage() {
  const { edit } = Route.useSearch();
  const navigate = useNavigate();
  const viewer = useMarket((state) => state.viewer);
  const { user, isPending } = useCurrentUserState();
  const profile = useMarket((state) => state.profile);

  const [loadingEdit, setLoadingEdit] = useState(Boolean(edit));
  const [editForbidden, setEditForbidden] = useState(false);
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState("mobiles");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState<Condition>("good");
  const [kind, setKind] = useState<Kind>("sale");
  const [price, setPrice] = useState("");
  const [negotiable, setNegotiable] = useState(true);
  const [city, setCity] = useState(profile.city || "Mumbai");
  const [area, setArea] = useState(profile.area || "");
  const [images, setImages] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [processingPhotos, setProcessingPhotos] = useState(false);
  const [formError, setFormError] = useState("");
  const submitLock = useRef(false);
  const photoLock = useRef(false);
  useEffect(() => { window.scrollTo(0, 0); setFormError(""); }, [step]);

  useEffect(() => {
    if (!edit) {
      setLoadingEdit(false);
      return;
    }
    setLoadingEdit(true);
    getListingDetail({ data: { id: edit } })
      .then((res) => {
        if (!res || (!res.isOwner && !viewer.isAdmin)) {
          setEditForbidden(true);
          return;
        }
        const ex = res.listing;
        setCategory(ex.category);
        setTitle(ex.title);
        setDescription(ex.description);
        setCondition(ex.condition ?? "good");
        setKind(ex.kind);
        setPrice(String(ex.price));
        setNegotiable(ex.negotiable);
        setCity(ex.city);
        setArea(ex.area);
        setImages(ex.images);
        setStep(1);
      })
      .catch(() => setEditForbidden(true))
      .finally(() => setLoadingEdit(false));
  }, [edit, viewer.isAdmin]);

  if (isPending) return <div className="p-6 text-center text-sm text-muted">Checking your session…</div>;

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-8">
        <ScreenHeader title="Post an ad" />
        <p className="mt-4 mb-4 text-sm text-muted">
          Sign in to publish and manage Marketplace listings on Falcon.
        </p>
        <FalconSignIn />
      </div>
    );
  }

  if (loadingEdit) {
    return (
      <div className="mx-auto max-w-2xl">
        <ScreenHeader title="Edit ad" />
        <p className="px-4 py-10 text-center text-sm font-semibold text-muted">Opening your ad…</p>
      </div>
    );
  }

  if (edit && editForbidden) {
    return (
      <div className="mx-auto max-w-2xl">
        <ScreenHeader title="Edit ad" />
        <p className="px-4 py-10 text-center text-sm font-semibold text-muted">
          That ad is not yours to edit.
        </p>
      </div>
    );
  }

  const library = DEMO_MODE ? (PHOTO_LIBRARY[category] ?? []) : [];
  const isJob = category === "jobs";
  const resolvedKind: Kind = isJob ? "job" : category === "property" ? kind : "sale";

  const next = () => {
    if (step === 0 && !category) {
      toast("Pick a category");
      return;
    }
    if (step === 1) {
      if (title.trim().length < 6) {
        toast("Add a clearer title (min 6 characters)");
        return;
      }
      if (description.trim().length < 12) {
        toast("Tell buyers a bit more (min 12 characters)");
        return;
      }
      const amount = Number(price);
      if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 100_000_000) {
        toast.error("Enter a price between ₹1 and ₹10 crore");
        return;
      }
    }
    if (step === 2 && area.trim().length < 2) {
      toast("Add an area or neighbourhood");
      return;
    }
    setStep((value) => Math.min(3, value + 1));
  };

  const submit = async () => {
    if (submitLock.current || photoLock.current) return;
    setFormError("");
    if (!user) { setFormError("Please sign in before publishing."); return; }
    if (!isJob && images.length === 0) {
      toast.error("Upload at least one photo");
      return;
    }
    submitLock.current = true;
    setSubmitting(true);
    try {
      const res = await saveListing({
        data: {
          id: edit || undefined,
          title: title.trim(),
          description: description.trim(),
          price: Number(price),
          kind: resolvedKind,
          negotiable: isJob ? false : negotiable,
          category,
          condition: isJob || category === "property" ? null : condition,
          city,
          area: area.trim(),
          images: isJob ? [] : images.slice(0, 4),
        },
      });
      void useMarket.getState().refreshMarketplace();
      toast.success(edit ? "Ad updated" : "Your ad is live");
      void navigate({ to: "/listing/$id", params: { id: res.id } });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not save listing";
      setFormError(message);
      toast.error(message);
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader
          title={edit ? "Edit ad" : "Post an ad"}
          onBack={step > 0 ? () => setStep((value) => value - 1) : undefined}
        />
      </div>

      <div className="mx-auto max-w-2xl px-4 py-4 md:py-8">
        <div className="hidden items-center justify-between pb-4 md:flex">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            {edit ? "Edit Listing" : "Post on Falcon Marketplace"}
          </h1>
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((v) => Math.max(0, v - 1))}
              className="text-xs font-semibold text-navy hover:underline"
            >
              Previous step
            </button>
          ) : null}
        </div>

        <div className="rounded-card border border-line bg-surface p-4 md:p-6">
          <div className="flex gap-1.5">
            {STEPS.map((label, index) => (
              <span
                key={label}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  index <= step ? "bg-brand" : "bg-line",
                )}
              />
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold tracking-wide text-muted uppercase">
            Step {step + 1} · {STEPS[step]}
          </p>

          {step === 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {CATEGORIES.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => {
                    setCategory(item.slug);
                    setImages([]);
                    if (item.slug === "jobs") setKind("job");
                    else if (item.slug === "property") setKind("rent");
                    else setKind("sale");
                    setStep(1);
                  }}
                  className={cn(
                    press,
                    "flex h-24 flex-col items-start justify-between rounded-card border p-3.5 text-left",
                    category === item.slug
                      ? "border-navy bg-brand-soft"
                      : "border-line bg-paper hover:bg-surface",
                  )}
                >
                  <CategoryIcon slug={item.slug} className="size-6 text-navy" />
                  <span className="text-sm font-bold text-ink">{item.label}</span>
                </button>
              ))}
            </div>
          ) : null}

          {step === 1 ? (
            <div className="mt-4 space-y-4">
              <Field label="Title">
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className={fieldClass}
                  placeholder="What are you offering?"
                  maxLength={120}
                />
              </Field>
              <Field label="Description">
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  className={cn(fieldClass, "h-32 resize-none py-3")}
                  placeholder="Condition, what's included, when you can meet."
                  maxLength={1500}
                />
              </Field>
              {category === "property" ? (
                <div className="grid grid-cols-2 gap-1 rounded-control bg-brand-soft p-1">
                  {(["rent", "sale"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setKind(item)}
                      className={cn(
                        "h-10 rounded-lg text-sm font-semibold",
                        kind === item ? "bg-surface text-navy" : "text-muted",
                      )}
                    >
                      {item === "rent" ? "For rent" : "For sale"}
                    </button>
                  ))}
                </div>
              ) : null}
              {!isJob && category !== "property" ? (
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink">Condition</p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {CONDITIONS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCondition(item.id)}
                        className={cn(
                          "h-11 rounded-control border text-xs font-semibold",
                          condition === item.id
                            ? "border-navy bg-navy text-surface"
                            : "border-line bg-surface text-ink",
                        )}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              <Field
                label={
                  isJob ? "Monthly pay (₹)" : resolvedKind === "rent" ? "Monthly rent (₹)" : "Price (₹)"
                }
              >
                <input
                  inputMode="numeric"
                  value={price}
                  onChange={(event) => setPrice(event.target.value.replace(/[^\d]/g, ""))}
                  className={fieldClass}
                  placeholder="0"
                />
              </Field>
              {!isJob ? (
                <button
                  type="button"
                  role="switch"
                  aria-checked={negotiable}
                  onClick={() => setNegotiable((value) => !value)}
                  className="flex h-12 w-full items-center justify-between rounded-control border border-line bg-surface px-3.5"
                >
                  <span className="text-sm font-semibold text-ink">Price is negotiable</span>
                  <span
                    className={cn(
                      "relative h-7 w-12 shrink-0 rounded-full border border-line transition-colors",
                      negotiable ? "bg-navy" : "bg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform",
                        negotiable ? "translate-x-5" : "translate-x-0",
                      )}
                    />
                  </span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={next}
                className={cn(
                  press,
                  "h-12 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                )}
              >
                Continue
              </button>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="mt-4 space-y-4">
              <Field label="City">
                <select
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className={fieldClass}
                >
                  {CITIES.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Area">
                <input
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  className={fieldClass}
                  placeholder="Neighbourhood"
                  maxLength={80}
                />
              </Field>
              <button
                type="button"
                onClick={next}
                className={cn(
                  press,
                  "h-12 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                )}
              >
                Continue
              </button>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="mt-4 space-y-4">
              {isJob ? (
                <p className="rounded-card bg-brand-soft p-4 text-sm font-medium text-navy">
                  Job posts don't need a photo. Publish when the pay and place look right.
                </p>
              ) : (
                <>
                  <p className="text-sm text-muted">
                    Upload up to four actual photos of your item (JPEG, PNG, or WebP).
                  </p>
                  {images.length ? (
                    <div className="flex gap-2 overflow-x-auto p-2">
                      {images.map((src) => (
                        <div key={src} className="relative size-20 shrink-0">
                          <img src={src} alt="" className="size-20 rounded-control object-cover" />
                          <button
                            type="button"
                            aria-label="Remove photo"
                            disabled={processingPhotos || submitting}
                            onClick={() =>
                              setImages((current) => current.filter((item) => item !== src))
                            }
                            className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-navy text-surface"
                          >
                            <X className="size-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <label
                    className={cn(
                      press,
                      "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-control border border-line bg-paper text-sm font-semibold text-ink hover:bg-desk",
                    )}
                  >
                    <ImagePlus className="size-5 text-navy" />
                    {processingPhotos ? "Preparing photos…" : images.length >= 4 ? "4 photos added" : "Upload photos from your device"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="sr-only"
                      disabled={processingPhotos || submitting || images.length >= 4}
                      onChange={async (event) => {
                        const files = Array.from(event.currentTarget.files ?? []);
                        event.currentTarget.value = "";
                        if (!files.length || photoLock.current) return;
                        photoLock.current = true;
                        setProcessingPhotos(true);
                        setFormError("");
                        try {
                          const { photos, skipped, failures } = await filesToPhotos(files, images.length);
                          setImages((current) => [...current, ...photos].slice(0, 4));
                          if (failures.length) setFormError(`${failures.length} photo(s) could not be read. Use JPEG, PNG or WebP under 30 MB.`);
                          if (skipped) toast("Four photos is the limit");
                          if (photos.length) toast.success(`${photos.length} photo(s) ready`);
                        } catch { setFormError("Could not prepare the photos. Try again."); }
                        finally { photoLock.current = false; setProcessingPhotos(false); }
                      }}
                    />
                  </label>
                  {library.length ? (
                    <>
                      <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                        Demo sample photos (VITE_DEMO_MODE enabled)
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {library.map((src) => {
                          const on = images.includes(src);
                          return (
                            <button
                              key={src}
                              type="button"
                              aria-pressed={on}
                              onClick={() =>
                                setImages((current) => {
                                  if (current.includes(src))
                                    return current.filter((item) => item !== src);
                                  if (current.length >= 4) return current;
                                  return [...current, src];
                                })
                              }
                              className={cn(
                                "relative aspect-square overflow-hidden rounded-control border-2",
                                on ? "border-navy" : "border-transparent",
                              )}
                            >
                              <img src={src} alt="" className="h-full w-full object-cover" />
                              {on ? (
                                <span className="absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-navy text-surface">
                                  <Check className="size-3.5" />
                                </span>
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  ) : null}
                </>
              )}
              {formError ? <p role="alert" className="rounded-control border border-red-200 bg-red-50 p-3 text-sm text-red-800">{formError}</p> : null}
              {!isJob ? <p role="status" className="text-sm font-medium text-muted">{processingPhotos ? "Preparing photos…" : `${images.length} of 4 photos ready`}</p> : null}
              <button
                type="button"
                disabled={submitting || processingPhotos || (!isJob && images.length === 0)}
                onClick={() => void submit()}
                className={cn(
                  press,
                  "h-12 w-full rounded-control bg-brand text-sm font-bold text-surface hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50",
                )}
              >
                {submitting ? "Saving…" : edit ? "Save changes" : "Publish ad"}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
