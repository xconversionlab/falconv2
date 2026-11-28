import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight, Heart, LayoutGrid, Shield } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Field, fieldClass, press } from "@/components/widgets";
import { InstallCard } from "@/components/install-card";
import { CITIES } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account")({ component: AccountPage });

function AccountPage() {
  const profile = useMarket((state) => state.profile);
  const setProfile = useMarket((state) => state.setProfile);
  const saved = useMarket((state) => state.saved.length);
  const reset = useMarket((state) => state.reset);
  const [safety, setSafety] = useState(false);
  const [askReset, setAskReset] = useState(false);

  return (
    <div className="min-h-full pb-8">
      <header className="px-4 pt-5">
        <img src="/falcon-logo.png" alt="Falcon" className="mx-auto w-40 rounded-card bg-surface" />
        <h1 className="mt-3 text-center text-xl font-extrabold">Your stall</h1>
        <p className="text-center text-sm font-semibold text-muted">Kept on this device. No account required.</p>
      </header>

      <div className="pt-4">
        <InstallCard />
      </div>

      <form
        className="space-y-3 px-4 py-5"
        onSubmit={(event) => {
          event.preventDefault();
          toast("Details saved");
        }}
      >
        <Field label="Name">
          <input value={profile.name} onChange={(event) => setProfile({ name: event.target.value })} className={fieldClass} maxLength={40} />
        </Field>
        <Field label="Phone">
          <input value={profile.phone} onChange={(event) => setProfile({ phone: event.target.value })} className={fieldClass} inputMode="tel" maxLength={16} />
        </Field>
        <Field label="City you post from">
          <select value={profile.city} onChange={(event) => setProfile({ city: event.target.value })} className={cn(fieldClass, "appearance-none")}>
            {CITIES.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
        </Field>
        <Field label="Area">
          <input value={profile.area} onChange={(event) => setProfile({ area: event.target.value })} className={fieldClass} maxLength={40} />
        </Field>
        <button type="submit" className={cn(press, "h-12 w-full rounded-control bg-navy font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]")}>
          Save details
        </button>
      </form>

      <div className="card-elevated mx-4 overflow-hidden rounded-card border border-line bg-surface">
        <Row to="/saved" icon={<Heart className="size-5" />} label="Saved ads" hint={String(saved)} />
        <Row to="/ads" icon={<LayoutGrid className="size-5" />} label="My ads" />
        <button type="button" onClick={() => setSafety((open) => !open)} className="flex h-14 w-full items-center gap-3 border-t border-line px-3 text-left font-extrabold">
          <Shield className="size-5 text-navy" />
          Safety tips
          <ChevronRight className={cn("ml-auto size-4 text-muted transition-transform", safety && "rotate-90")} />
        </button>
        {safety ? (
          <ul className="space-y-2 border-t border-line px-4 py-3 text-sm font-semibold text-muted">
            <li>Meet in a busy place, and tell someone where you are going.</li>
            <li>Falcon will never ask for an OTP. Neither should a buyer.</li>
            <li>Check the item, then pay. Avoid shipping money to a stranger.</li>
          </ul>
        ) : null}
      </div>

      <section className="mx-4 mt-4 rounded-card bg-brand-soft p-4 shadow-[inset_0_0_0_1px_rgb(0_184_208_/_0.12)]">
        <h2 className="font-extrabold text-navy">About Falcon</h2>
        <p className="mt-1 text-sm font-semibold">
          A local classifieds board. Browse what is nearby, post what you are done with, and chat before you meet.
        </p>
      </section>

      <div className="px-4 pt-4">
        {askReset ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                reset();
                setAskReset(false);
                toast("Demo board restored");
              }}
              className={cn(press, "h-12 flex-1 rounded-control bg-navy text-sm font-extrabold text-surface")}
            >
              Restore sample ads
            </button>
            <button type="button" onClick={() => setAskReset(false)} className={cn(press, "h-12 flex-1 rounded-control border border-line text-sm font-extrabold")}>
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setAskReset(true)} className="h-11 w-full text-sm font-extrabold text-muted">
            Reset this device
          </button>
        )}
      </div>
    </div>
  );
}

function Row({
  to,
  icon,
  label,
  hint,
}: {
  to: "/saved" | "/ads";
  icon: ReactNode;
  label: string;
  hint?: string;
}) {
  return (
    <Link to={to} className="flex h-14 items-center gap-3 border-t border-line px-3 font-extrabold first:border-t-0">
      <span className="text-navy">{icon}</span>
      {label}
      {hint ? <span className="ml-auto text-sm text-muted tabular-nums">{hint}</span> : <ChevronRight className="ml-auto size-4 text-muted" />}
      {hint ? <ChevronRight className="size-4 text-muted" /> : null}
    </Link>
  );
}
