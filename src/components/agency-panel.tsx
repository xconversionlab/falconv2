import { useEffect, useState } from "react";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { getAgency, applyAgency, submitDeal, reviewAgency, reviewDeal } from "@/lib/market/agency";
import { fieldClass } from "@/components/widgets";
import { toast } from "sonner";
import { ShieldCheck, Handshake } from "lucide-react";

const btn = "rounded-control bg-navy px-4 py-3 font-bold text-white disabled:opacity-50";
export function AgencyPanel() {
  const { user, isPending } = useCurrentUserState();
  return <AgencyWorkspace key={user?.id ?? "guest"} user={user} isPending={isPending} />;
}
function AgencyWorkspace({ user, isPending }: ReturnType<typeof useCurrentUserState>) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getAgency>> | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    if (user && !user.isDevFallback)
      getAgency()
        .then((v) => {
          if (active) setData(v);
        })
        .catch(() => {
          if (active) setError("Unable to load agency workspace. Please try again.");
        });
    return () => {
      active = false;
    };
  }, [user]);
  async function run(fn: () => Promise<unknown>) {
    setBusy(true);
    try {
      await fn();
      setData(await getAgency());
      toast.success("Saved");
    } catch {
      toast.error("Could not save. Check your details or try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="space-y-4">
      <div className="rounded-card bg-navy p-5 text-white">
        <Handshake className="mb-3 size-8" />
        <h2 className="text-2xl font-extrabold">Falcon Agency</h2>
        <p className="mt-2 text-sm">
          Build a local resale business with Falcon. Source used products, coordinate inspections
          and connect buyers and sellers as an approved partner.
        </p>
      </div>
      <div className="rounded-card border border-line bg-surface p-4 text-sm">
        <h3 className="flex items-center gap-2 font-extrabold">
          <ShieldCheck className="size-5 text-navy" /> How it works
        </h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Apply with your contact details and local market experience.</li>
          <li>Falcon reviews your application before granting partner access.</li>
          <li>Submit buying or selling opportunities for company review.</li>
          <li>
            Earn agreed commissions on eligible completed transactions. Rates and payouts are not
            yet configured.
          </li>
        </ol>
      </div>
      {isPending ? (
        <p>Checking account…</p>
      ) : !user ? (
        <>
          <p>Sign in to apply and track your application.</p>
          <FalconSignIn />
        </>
      ) : user.isDevFallback ? (
        <p>Agency applications require a configured real sign-in account.</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : !data ? (
        <p>Loading your application…</p>
      ) : (
        <>
          {data.mine && (
            <div className="rounded-card border border-line bg-surface p-4">
              <h3 className="font-bold">
                Application: <span className="capitalize">{data.mine.status}</span>
              </h3>
              <p className="text-sm text-muted">
                {data.mine.city} · {data.mine.name}
              </p>
            </div>
          )}
          {(!data.mine || data.mine.status === "rejected") && (
            <form
              className="space-y-3 rounded-card border border-line bg-surface p-4"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                void run(() =>
                  applyAgency({
                    data: {
                      name: String(f.get("name")),
                      phone: String(f.get("phone")),
                      city: String(f.get("city")),
                      experience: String(f.get("experience")),
                      consent: true,
                    },
                  }),
                );
              }}
            >
              <h3 className="font-extrabold">Apply for an agency</h3>
              <label className="block">
                Full name
                <input
                  className={fieldClass}
                  name="name"
                  defaultValue={user.displayName ?? ""}
                  required
                  minLength={2}
                  maxLength={80}
                />
              </label>
              <label className="block">
                Phone
                <input
                  className={fieldClass}
                  name="phone"
                  type="tel"
                  required
                  pattern="\\+?[0-9]{10,15}"
                />
              </label>
              <label className="block">
                City / service area
                <input className={fieldClass} name="city" required minLength={2} maxLength={80} />
              </label>
              <label className="block">
                Experience or business plan
                <textarea
                  className={fieldClass}
                  name="experience"
                  required
                  minLength={10}
                  maxLength={1000}
                />
              </label>
              <label className="flex gap-2 text-sm">
                <input type="checkbox" required /> I agree to Falcon contacting me for verification.
                Approval and income are not guaranteed.
              </label>
              <button className={btn} disabled={busy}>
                Submit application
              </button>
            </form>
          )}
          {data.mine?.status === "approved" && (
            <form
              className="space-y-3 rounded-card border border-line bg-surface p-4"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                void run(() =>
                  submitDeal({
                    data: {
                      title: String(f.get("title")),
                      direction: f.get("direction") === "buy" ? "buy" : "sell",
                      amount: Number(f.get("amount")),
                    },
                  }),
                );
              }}
            >
              <h3 className="font-extrabold">Submit an opportunity</h3>
              <label className="block">
                Product and condition
                <input name="title" className={fieldClass} required minLength={3} maxLength={160} />
              </label>
              <label className="block">
                Transaction type
                <select name="direction" className={fieldClass}>
                  <option value="buy">Source for Falcon</option>
                  <option value="sell">Sell for Falcon</option>
                </select>
              </label>
              <label className="block">
                Proposed price (₹)
                <input
                  name="amount"
                  type="number"
                  min={1}
                  max={100000000}
                  step={1}
                  required
                  className={fieldClass}
                />
              </label>
              <button className={btn} disabled={busy}>
                Send for review
              </button>
            </form>
          )}
          {data.deals.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-extrabold">My opportunities</h3>
              {data.deals.map((d) => (
                <div key={d.id} className="rounded-card border border-line p-3">
                  {d.title} · ₹{d.amount.toLocaleString("en-IN")} · {d.direction} ·{" "}
                  <strong className="capitalize">{d.status}</strong>
                </div>
              ))}
            </div>
          )}
          {data.admin && (
            <div className="space-y-3">
              <h3 className="text-lg font-extrabold">Agency review desk</h3>
              {data.applications.map((a) => (
                <div key={a.user_id} className="space-y-2 rounded-card border border-line p-3">
                  <strong>
                    {a.name} · {a.status}
                  </strong>
                  <p>
                    {a.city} · {a.phone}
                  </p>
                  <p>{a.experience}</p>
                  <div className="flex flex-wrap gap-2">
                    {(a.status === "pending"
                      ? (["approved", "rejected"] as const)
                      : a.status === "approved"
                        ? (["suspended"] as const)
                        : a.status === "suspended"
                          ? (["approved"] as const)
                          : []
                    ).map((status) => (
                      <button
                        key={status}
                        className={btn}
                        disabled={busy}
                        onClick={() =>
                          void run(() => reviewAgency({ data: { userId: a.user_id, status } }))
                        }
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <h3 className="font-extrabold">Deal queue</h3>
              {data.queue.map((d) => (
                <div key={d.id} className="space-y-2 rounded-card border border-line p-3">
                  <p>
                    {d.title} · ₹{d.amount} · {d.status}
                  </p>
                  <div className="flex gap-2">
                    {(d.status === "submitted"
                      ? (["accepted", "declined"] as const)
                      : d.status === "accepted"
                        ? (["completed", "declined"] as const)
                        : []
                    ).map((status) => (
                      <button
                        key={status}
                        className={btn}
                        disabled={busy}
                        onClick={() => void run(() => reviewDeal({ data: { id: d.id, status } }))}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
