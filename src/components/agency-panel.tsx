import { useCallback, useEffect, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  IndianRupee,
  Package,
  Plus,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { Field, fieldClass, press } from "@/components/widgets";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import {
  addAgencyInventory,
  addAgencyLead,
  applyAgency,
  getAgencyState,
  requestAgencyPayout,
  submitDeal,
  updateAgencyInventoryStatus,
  updateAgencyLeadStage,
} from "@/lib/market/agency";
import {
  CATEGORIES,
  CITIES,
  CONDITIONS,
  estimateValuation,
  formatInr,
  type AgencyLead,
  type Condition,
} from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { cn } from "@/lib/utils";

type AgencyPayload = Awaited<ReturnType<typeof getAgencyState>>;

function formatIsoAgo(iso: string) {
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return "";
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function AgencyPanel() {
  const { user, isPending } = useCurrentUserState();
  const [state, setState] = useState<AgencyPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"workbench" | "leads" | "inventory" | "payouts" | "apply">(
    "apply",
  );
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAgencyState();
      setState(data);
      if (data.mine?.status === "approved") {
        setTab((prev) => (prev === "apply" ? "workbench" : prev));
      }
    } catch {
      // Leave previous state if transient
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load, user?.id]);

  // Valuation calculator state
  const [valCategory, setValCategory] = useState("electronics");
  const [valCondition, setValCondition] = useState<Condition>("like-new");
  const [valAge, setValAge] = useState("1");
  const [valBase, setValBase] = useState("85000");

  // Deal form
  const [dealTitle, setDealTitle] = useState("");
  const [dealDirection, setDealDirection] = useState<"buy" | "sell">("buy");
  const [dealAmount, setDealAmount] = useState("");

  // Lead form
  const [leadSeller, setLeadSeller] = useState("");
  const [leadTitle, setLeadTitle] = useState("");
  const [leadCity, setLeadCity] = useState("Mumbai");
  const [leadAsking, setLeadAsking] = useState("");
  const [leadNotes, setLeadNotes] = useState("");

  // Inventory form
  const [invTitle, setInvTitle] = useState("");
  const [invCategory, setInvCategory] = useState("mobiles");
  const [invCost, setInvCost] = useState("");
  const [invList, setInvList] = useState("");
  const [invGrade, setInvGrade] = useState<"A+" | "A" | "B">("A+");

  // Payout form
  const [payoutAmount, setPayoutAmount] = useState("");
  const [payoutDest, setPayoutDest] = useState("");

  const signedIn = Boolean(state?.signedIn);
  const mine = state?.mine ?? null;
  const isApproved = mine?.status === "approved";
  const effectiveRate = mine?.commission_rate ?? state?.defaultCommissionRate ?? 6;
  const leads = state?.leads ?? [];
  const inventory = state?.inventory ?? [];
  const deals = state?.deals ?? [];
  const payouts = state?.payouts ?? [];
  const balance = state?.balance ?? { earned: 0, reservedOrPaid: 0, available: 0 };

  const pendingCommissions = deals
    .filter((d) => d.status === "accepted" || d.status === "submitted")
    .reduce((sum, d) => sum + d.commission_amount, 0);

  const valuation = estimateValuation({
    category: valCategory,
    condition: valCondition,
    ageYears: Math.max(0, Number(valAge) || 0),
    basePrice: Math.max(500, Number(valBase) || 0),
    commissionRate: effectiveRate,
  });

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="grid items-stretch overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-12">
        <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy">
                <Handshake className="size-4" /> Falcon Authorized Partner Network
              </p>
              <span className="text-xs font-semibold text-muted capitalize">
                Status: <strong className="text-ink">{mine?.status ?? "Not Applied"}</strong>
                {mine?.tier ? ` · ${mine.tier}` : ""}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Source, inspect, value, and trade on behalf of Falcon.
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Apply for authorization, log field inspections, manage partner inventory, and earn
              verified commissions once approved by a Super Admin.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {(
              [
                ["workbench", "Valuation & Deals"],
                ["leads", `Leads (${leads.length})`],
                ["inventory", `Inventory (${inventory.length})`],
                ["payouts", "Commissions & Payouts"],
                ["apply", "Partner Onboarding"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={cn(
                  "h-10 rounded-control px-3.5 text-xs font-semibold whitespace-nowrap transition-colors",
                  tab === id
                    ? "bg-navy text-surface"
                    : "border border-line bg-paper text-ink hover:border-navy/40",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <img
            src={MEDIA.agencyInspection}
            alt="Falcon Agency specialist inspecting devices"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Active sourcing leads" value={String(leads.length)} />
        <KpiCard
          label="Agency inventory"
          value={String(inventory.filter((i) => i.status === "in-stock").length)}
          sub="units in stock"
        />
        <KpiCard
          label="Pending deal commissions"
          value={formatInr(pendingCommissions)}
          sub={`${effectiveRate}% partner rate`}
        />
        <KpiCard
          label="Available to withdraw"
          value={formatInr(balance.available)}
          sub="Simulated payouts"
        />
      </div>

      {!isPending && !loading && !signedIn ? (
        <div className="rounded-card border border-line bg-surface p-5">
          <p className="mb-3 text-sm font-semibold text-ink">
            Sign in with a verified Falcon account to apply as a Partner or access the Workbench.
          </p>
          <FalconSignIn />
        </div>
      ) : null}

      {/* TAB 1: WORKBENCH */}
      {tab === "workbench" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <Calculator className="size-4 text-navy" /> Inspection & Valuation Estimator
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Category">
                <select
                  value={valCategory}
                  onChange={(e) => setValCategory(e.target.value)}
                  className={fieldClass}
                >
                  {CATEGORIES.filter((c) => c.slug !== "jobs" && c.slug !== "property").map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Inspected condition">
                <select
                  value={valCondition}
                  onChange={(e) => setValCondition(e.target.value as Condition)}
                  className={fieldClass}
                >
                  {CONDITIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Age (years)">
                <input
                  inputMode="numeric"
                  value={valAge}
                  onChange={(e) => setValAge(e.target.value.replace(/[^\d.]/g, ""))}
                  className={fieldClass}
                />
              </Field>
              <Field label="Original / market price (₹)">
                <input
                  inputMode="numeric"
                  value={valBase}
                  onChange={(e) => setValBase(e.target.value.replace(/[^\d]/g, ""))}
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-control border border-line bg-paper p-4">
              <div>
                <p className="text-[11px] font-medium text-muted">Falcon Buy Offer</p>
                <p className="mt-1 font-mono text-base font-bold text-ink tabular-nums">
                  {formatInr(valuation.buyOffer)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted">Target Resale</p>
                <p className="mt-1 font-mono text-base font-bold text-navy tabular-nums">
                  {formatInr(valuation.resaleEstimate)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted">
                  Est. Comm ({effectiveRate}%)
                </p>
                <p className="mt-1 font-mono text-base font-bold text-emerald-700 tabular-nums">
                  {formatInr(valuation.partnerCommission)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDealTitle(`Inspected ${valCategory} (${valCondition})`);
                setDealAmount(String(valuation.buyOffer));
                setDealDirection("buy");
                toast("Loaded valuation into deal submission");
              }}
              className={cn(
                press,
                "h-10 w-full rounded-control border border-line bg-surface text-xs font-semibold text-navy hover:bg-paper",
              )}
            >
              Use valuation in transaction form
            </button>
          </div>

          <div className="space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <ClipboardCheck className="size-4 text-navy" /> Submit Buy / Sell Opportunity
            </h2>
            {!isApproved ? (
              <div className="rounded-control border border-line bg-paper p-4 text-sm text-muted">
                {mine?.status === "pending"
                  ? "Your partner application is under Super Admin review. Deal submission unlocks upon approval."
                  : mine?.status === "suspended"
                    ? "Your partner account is currently suspended."
                    : "Approved partner access is required before submitting deals. Apply in Partner Onboarding."}
              </div>
            ) : (
              <form
                className="space-y-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const amount = Number(dealAmount);
                  if (dealTitle.trim().length < 3 || !Number.isFinite(amount) || amount <= 0) {
                    toast.error("Enter valid product details and amount");
                    return;
                  }
                  setBusy(true);
                  try {
                    await submitDeal({
                      data: { title: dealTitle.trim(), direction: dealDirection, amount },
                    });
                    setDealTitle("");
                    setDealAmount("");
                    await load();
                    toast.success("Opportunity submitted for Falcon review");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Failed to submit deal");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <Field label="Product & inspection summary">
                  <input
                    value={dealTitle}
                    onChange={(e) => setDealTitle(e.target.value)}
                    placeholder="e.g. iPad Pro M2 256 GB — Grade A+"
                    className={fieldClass}
                    required
                    minLength={3}
                  />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Transaction direction">
                    <select
                      value={dealDirection}
                      onChange={(e) => setDealDirection(e.target.value as "buy" | "sell")}
                      className={fieldClass}
                    >
                      <option value="buy">Buy / Source for Falcon</option>
                      <option value="sell">Sell on behalf of Falcon</option>
                    </select>
                  </Field>
                  <Field label="Proposed amount (₹)">
                    <input
                      inputMode="numeric"
                      value={dealAmount}
                      onChange={(e) => setDealAmount(e.target.value.replace(/[^\d]/g, ""))}
                      placeholder="45000"
                      className={fieldClass}
                      required
                    />
                  </Field>
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className={cn(
                    press,
                    "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                  )}
                >
                  Submit deal for approval
                </button>
              </form>
            )}

            <div className="border-t border-line pt-4">
              <h3 className="mb-2.5 text-xs font-semibold text-muted">Recent deal submissions</h3>
              {deals.length === 0 ? (
                <p className="text-xs text-muted">No deal submissions yet.</p>
              ) : (
                <div className="space-y-2">
                  {deals.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-3 rounded-control border border-line bg-paper px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-ink">{d.title}</p>
                        <p className="text-muted">
                          {d.direction.toUpperCase()} ·{" "}
                          <span className="font-mono tabular-nums">{formatInr(d.amount)}</span> ·
                          Comm ({d.commission_rate}%){" "}
                          <span className="font-mono tabular-nums">
                            {formatInr(d.commission_amount)}
                          </span>
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 font-semibold capitalize",
                          d.status === "completed"
                            ? "text-emerald-700"
                            : d.status === "accepted"
                              ? "text-navy"
                              : d.status === "declined"
                                ? "text-red-700"
                                : "text-amber-700",
                        )}
                      >
                        {d.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* TAB 2: LEADS */}
      {tab === "leads" ? (
        !isApproved ? (
          <div className="rounded-card border border-line bg-surface p-6 text-sm text-muted">
            Approved Falcon Partner authorization is required to manage sourcing leads.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              className="space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-4 lg:self-start"
              onSubmit={async (e) => {
                e.preventDefault();
                const asking = Number(leadAsking);
                if (!Number.isFinite(asking) || asking <= 0) {
                  toast.error("Enter a valid asking price");
                  return;
                }
                setBusy(true);
                try {
                  await addAgencyLead({
                    data: {
                      sellerName: leadSeller.trim(),
                      itemTitle: leadTitle.trim(),
                      category: "electronics",
                      city: leadCity,
                      askingPrice: asking,
                      estimatedResale: Math.round(asking * 1.18),
                      inspectionNotes: leadNotes.trim() || "Initial sourcing lead logged.",
                    },
                  });
                  setLeadSeller("");
                  setLeadTitle("");
                  setLeadAsking("");
                  setLeadNotes("");
                  await load();
                  toast.success("Lead saved");
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Failed to save lead");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <Plus className="size-4 text-navy" /> Log sourcing lead
              </h2>
              <Field label="Seller name">
                <input
                  value={leadSeller}
                  onChange={(e) => setLeadSeller(e.target.value)}
                  className={fieldClass}
                  required
                  minLength={2}
                />
              </Field>
              <Field label="Item / asset">
                <input
                  value={leadTitle}
                  onChange={(e) => setLeadTitle(e.target.value)}
                  className={fieldClass}
                  placeholder="e.g. Canon EOS R6 Body"
                  required
                  minLength={3}
                />
              </Field>
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="City">
                  <select
                    value={leadCity}
                    onChange={(e) => setLeadCity(e.target.value)}
                    className={fieldClass}
                  >
                    {CITIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Seller ask (₹)">
                  <input
                    inputMode="numeric"
                    value={leadAsking}
                    onChange={(e) => setLeadAsking(e.target.value.replace(/[^\d]/g, ""))}
                    className={fieldClass}
                    required
                  />
                </Field>
              </div>
              <Field label="Inspection notes">
                <textarea
                  value={leadNotes}
                  onChange={(e) => setLeadNotes(e.target.value)}
                  className={cn(fieldClass, "h-20 resize-none py-2")}
                />
              </Field>
              <button
                type="submit"
                disabled={busy}
                className={cn(
                  press,
                  "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                )}
              >
                Add lead
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {leads.length === 0 ? (
                <div className="rounded-card border border-line bg-surface p-6 text-sm text-muted">
                  No sourcing leads recorded yet.
                </div>
              ) : (
                leads.map((lead) => {
                  const stages: AgencyLead["stage"][] = [
                    "sourced",
                    "inspected",
                    "valued",
                    "acquired",
                    "listed",
                  ];
                  return (
                    <div
                      key={lead.id}
                      className="rounded-card border border-line bg-surface p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-muted">
                            {lead.seller_name} · {lead.city} · {formatIsoAgo(lead.created_at)}
                          </p>
                          <h3 className="mt-0.5 text-base font-bold text-ink">{lead.item_title}</h3>
                        </div>
                        <div className="text-right font-mono text-xs tabular-nums">
                          <p className="text-muted">Ask: {formatInr(lead.asking_price)}</p>
                          <p className="font-bold text-navy">
                            Est. Resale: {formatInr(lead.estimated_resale)}
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-muted">{lead.inspection_notes}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {stages.map((stage) => (
                          <button
                            key={stage}
                            type="button"
                            disabled={busy}
                            onClick={async () => {
                              setBusy(true);
                              try {
                                await updateAgencyLeadStage({ data: { id: lead.id, stage } });
                                await load();
                                toast(`Lead moved to ${stage}`);
                              } catch (err) {
                                toast.error(err instanceof Error ? err.message : "Failed to update stage");
                              } finally {
                                setBusy(false);
                              }
                            }}
                            className={cn(
                              "h-8 rounded-control px-2.5 text-[11px] font-semibold capitalize transition-colors",
                              lead.stage === stage
                                ? "bg-navy text-surface"
                                : "border border-line bg-paper text-muted hover:text-ink",
                            )}
                          >
                            {stage}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )
      ) : null}

      {/* TAB 3: INVENTORY */}
      {tab === "inventory" ? (
        !isApproved ? (
          <div className="rounded-card border border-line bg-surface p-6 text-sm text-muted">
            Approved Falcon Partner authorization is required to manage agency inventory.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              className="space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-4 lg:self-start"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await addAgencyInventory({
                    data: {
                      title: invTitle.trim(),
                      category: invCategory,
                      city: mine?.city || "Mumbai",
                      acquiredCost: Number(invCost) || 15000,
                      listPrice: Number(invList) || 19500,
                      grade: invGrade,
                    },
                  });
                  setInvTitle("");
                  setInvCost("");
                  setInvList("");
                  await load();
                  toast.success("Inventory item recorded");
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Failed to add inventory");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <Package className="size-4 text-navy" /> Add verified inventory
              </h2>
              <Field label="Product title">
                <input
                  value={invTitle}
                  onChange={(e) => setInvTitle(e.target.value)}
                  className={fieldClass}
                  required
                  minLength={3}
                />
              </Field>
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="Category">
                  <select
                    value={invCategory}
                    onChange={(e) => setInvCategory(e.target.value)}
                    className={fieldClass}
                  >
                    {CATEGORIES.filter((c) => c.slug !== "jobs").map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Inspection grade">
                  <select
                    value={invGrade}
                    onChange={(e) => setInvGrade(e.target.value as "A+" | "A" | "B")}
                    className={fieldClass}
                  >
                    <option value="A+">Grade A+</option>
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                  </select>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="Acquired cost (₹)">
                  <input
                    inputMode="numeric"
                    value={invCost}
                    onChange={(e) => setInvCost(e.target.value.replace(/[^\d]/g, ""))}
                    className={fieldClass}
                    required
                  />
                </Field>
                <Field label="Target list (₹)">
                  <input
                    inputMode="numeric"
                    value={invList}
                    onChange={(e) => setInvList(e.target.value.replace(/[^\d]/g, ""))}
                    className={fieldClass}
                    required
                  />
                </Field>
              </div>
              <button
                type="submit"
                disabled={busy}
                className={cn(
                  press,
                  "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                )}
              >
                Add to inventory
              </button>
            </form>

            <div className="overflow-x-auto rounded-card border border-line bg-surface lg:col-span-8">
              {inventory.length === 0 ? (
                <p className="p-6 text-sm text-muted">No agency inventory items recorded yet.</p>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-line bg-paper text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Item</th>
                      <th className="px-4 py-3 font-semibold">Grade</th>
                      <th className="px-4 py-3 font-semibold text-right">Acquired</th>
                      <th className="px-4 py-3 font-semibold text-right">List Price</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {inventory.map((item) => (
                      <tr key={item.id} className="hover:bg-paper/60">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-ink">{item.title}</p>
                          <p className="text-[11px] text-muted">{item.city}</p>
                        </td>
                        <td className="px-4 py-3 font-mono font-semibold">{item.grade}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums">
                          {formatInr(item.acquired_cost)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-semibold text-navy tabular-nums">
                          {formatInr(item.list_price)}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={item.status}
                            disabled={busy}
                            onChange={async (e) => {
                              setBusy(true);
                              try {
                                await updateAgencyInventoryStatus({
                                  data: {
                                    id: item.id,
                                    status: e.target.value as typeof item.status,
                                  },
                                });
                                await load();
                              } catch (err) {
                                toast.error(err instanceof Error ? err.message : "Failed to update");
                              } finally {
                                setBusy(false);
                              }
                            }}
                            className="h-8 rounded-control border border-line bg-paper px-2 text-xs font-semibold"
                          >
                            <option value="in-stock">In stock</option>
                            <option value="reserved">Reserved</option>
                            <option value="sold">Sold</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )
      ) : null}

      {/* TAB 4: PAYOUTS */}
      {tab === "payouts" ? (
        !isApproved ? (
          <div className="rounded-card border border-line bg-surface p-6 text-sm text-muted">
            Approved Falcon Partner authorization is required to request commission payouts.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-5">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <IndianRupee className="size-4 text-navy" /> Request Simulated Payout
              </h2>
              <div className="rounded-control border border-line bg-paper p-4">
                <p className="text-xs text-muted">Available verified balance</p>
                <p className="mt-1 font-mono text-2xl font-bold text-navy tabular-nums">
                  {formatInr(balance.available)}
                </p>
                <p className="mt-1 text-[11px] text-muted">
                  Simulated payout workflow — no real bank settlement occurs until live payout
                  infrastructure is configured.
                </p>
              </div>
              <form
                className="space-y-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const amt = Number(payoutAmount);
                  if (!Number.isFinite(amt) || amt <= 0) {
                    toast.error("Enter payout amount");
                    return;
                  }
                  if (amt > balance.available) {
                    toast.error("Amount exceeds available balance");
                    return;
                  }
                  setBusy(true);
                  try {
                    await requestAgencyPayout({
                      data: {
                        amount: amt,
                        upiOrBank: payoutDest.trim(),
                        idempotencyKey: crypto.randomUUID(),
                      },
                    });
                    setPayoutAmount("");
                    await load();
                    toast.success("Simulated payout request sent to Super Admin");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Payout request failed");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <Field label="Amount to withdraw (₹)">
                  <input
                    inputMode="numeric"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value.replace(/[^\d]/g, ""))}
                    placeholder={String(balance.available || 1000)}
                    className={fieldClass}
                    required
                  />
                </Field>
                <Field label="UPI ID or Bank Reference">
                  <input
                    value={payoutDest}
                    onChange={(e) => setPayoutDest(e.target.value)}
                    placeholder="name@bank or IFSC/Acct reference"
                    className={fieldClass}
                    required
                    minLength={4}
                  />
                </Field>
                <button
                  type="submit"
                  disabled={busy || balance.available <= 0}
                  className={cn(
                    press,
                    "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface disabled:opacity-50",
                  )}
                >
                  Submit payout request
                </button>
              </form>
            </div>

            <div className="space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-7">
              <h2 className="text-base font-bold text-ink">Commission & Payout Ledger</h2>
              {payouts.length === 0 ? (
                <p className="text-sm text-muted">No payout requests submitted yet.</p>
              ) : (
                <div className="space-y-2">
                  {payouts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 rounded-control border border-line bg-paper px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-ink">{p.upi_or_bank}</p>
                        <p className="text-muted">
                          {p.partner_name} · {formatIsoAgo(p.created_at)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-sm font-bold text-ink tabular-nums">
                          {formatInr(p.amount)}
                        </p>
                        <p
                          className={cn(
                            "font-semibold capitalize",
                            p.status === "simulated-paid"
                              ? "text-emerald-700"
                              : p.status === "rejected"
                                ? "text-red-700"
                                : "text-amber-700",
                          )}
                        >
                          {p.status.replace("-", " ")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )
      ) : null}

      {/* TAB 5: AUTHORIZED PARTNER APPLICATION */}
      {tab === "apply" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <UserPlus className="size-4 text-navy" /> Partner Program Architecture
            </h2>
            <ol className="space-y-3 text-sm text-muted">
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-navy" />
                <span>Apply with your city coverage, phone, and sourcing background.</span>
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-navy" />
                <span>Super Admin verifies and activates your authorized partner profile.</span>
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-navy" />
                <span>
                  Inspect assets, propose Falcon buy/sell deals, and earn {effectiveRate}% commission
                  on completed trades.
                </span>
              </li>
            </ol>
          </div>

          <div className="rounded-card border border-line bg-surface p-5 lg:col-span-7">
            {mine && mine.status !== "rejected" ? (
              <div className="space-y-2">
                <h2 className="text-base font-bold text-ink">Your Partner Application</h2>
                <p className="text-sm text-muted">
                  Status: <strong className="capitalize text-ink">{mine.status}</strong> · Tier:{" "}
                  <strong className="text-ink">{mine.tier}</strong> · Commission:{" "}
                  <strong className="font-mono text-ink">{mine.commission_rate}%</strong>
                </p>
                <p className="text-xs text-muted">
                  {mine.name} ({mine.phone}) · {mine.city}
                </p>
                <p className="text-xs text-muted">{mine.experience}</p>
              </div>
            ) : (
              <form
                className="space-y-3.5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!signedIn) {
                    toast.error("Sign in first to apply");
                    return;
                  }
                  const f = new FormData(e.currentTarget);
                  const payload = {
                    name: String(f.get("name") || "").trim(),
                    phone: String(f.get("phone") || "").trim(),
                    city: String(f.get("city") || "").trim(),
                    experience: String(f.get("experience") || "").trim(),
                    consent: true as const,
                  };
                  setBusy(true);
                  try {
                    await applyAgency({ data: payload });
                    await load();
                    toast.success("Partner application submitted (pending Admin review)");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Failed to submit application");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <h2 className="text-base font-bold text-ink">
                  {mine?.status === "rejected"
                    ? "Re-apply to become a Falcon Partner"
                    : "Apply to become a Falcon Partner"}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Full name">
                    <input
                      className={fieldClass}
                      name="name"
                      defaultValue={user?.displayName ?? mine?.name ?? ""}
                      required
                      minLength={2}
                      maxLength={80}
                    />
                  </Field>
                  <Field label="Phone number">
                    <input
                      className={fieldClass}
                      name="phone"
                      type="tel"
                      defaultValue={mine?.phone ?? ""}
                      placeholder="+91 98..."
                      required
                    />
                  </Field>
                </div>
                <Field label="City / primary service area">
                  <input
                    className={fieldClass}
                    name="city"
                    defaultValue={mine?.city ?? ""}
                    required
                    minLength={2}
                  />
                </Field>
                <Field label="Sourcing & inspection experience">
                  <textarea
                    className={cn(fieldClass, "h-24 resize-none py-2.5")}
                    name="experience"
                    defaultValue={mine?.experience ?? ""}
                    required
                    minLength={10}
                  />
                </Field>
                <label className="flex items-start gap-2 text-xs text-muted">
                  <input type="checkbox" required className="mt-0.5 accent-navy" />
                  <span>
                    I acknowledge that partner onboarding requires Super Admin approval and
                    payouts are currently simulated.
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={busy || !signedIn}
                  className={cn(
                    press,
                    "h-11 rounded-control bg-navy px-6 text-sm font-semibold text-surface disabled:opacity-50",
                  )}
                >
                  Submit partner application
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function KpiCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 font-mono text-xl font-bold text-ink tabular-nums">{value}</p>
      {sub ? <p className="mt-0.5 text-[11px] text-muted">{sub}</p> : null}
    </div>
  );
}
