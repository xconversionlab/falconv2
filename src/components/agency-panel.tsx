import { useEffect, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  IndianRupee,
  Package,
  Plus,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { Field, fieldClass, press } from "@/components/widgets";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { applyAgency, getAgency, submitDeal } from "@/lib/market/agency";
import {
  CATEGORIES,
  CITIES,
  CONDITIONS,
  estimateValuation,
  formatInr,
  postedAgo,
  type AgencyLead,
  type Condition,
} from "@/lib/market/catalog";
import { MEDIA } from "@/lib/market/media";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export function AgencyPanel() {
  const { user } = useCurrentUserState();
  const [serverData, setServerData] = useState<Awaited<ReturnType<typeof getAgency>> | null>(null);

  useEffect(() => {
    let active = true;
    if (user && !user.isDevFallback) {
      getAgency()
        .then((v) => {
          if (active) setServerData(v);
        })
        .catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, [user]);

  const localAgency = useMarket((s) => s.localAgency);
  const applyLocalAgency = useMarket((s) => s.applyLocalAgency);
  const setLocalAgencyStatus = useMarket((s) => s.setLocalAgencyStatus);
  const agencyLeads = useMarket((s) => s.agencyLeads);
  const addAgencyLead = useMarket((s) => s.addAgencyLead);
  const updateLeadStage = useMarket((s) => s.updateLeadStage);
  const agencyInventory = useMarket((s) => s.agencyInventory);
  const addAgencyInventory = useMarket((s) => s.addAgencyInventory);
  const setInventoryStatus = useMarket((s) => s.setInventoryStatus);
  const agencyDeals = useMarket((s) => s.agencyDeals);
  const submitLocalDeal = useMarket((s) => s.submitLocalDeal);
  const payoutRequests = useMarket((s) => s.payoutRequests);
  const requestPayout = useMarket((s) => s.requestPayout);
  const defaultRate = useMarket((s) => s.platformSettings.commissionPercent);

  const [tab, setTab] = useState<"workbench" | "leads" | "inventory" | "payouts" | "apply">(
    localAgency.status === "approved" ? "workbench" : "apply",
  );
  const [busy, setBusy] = useState(false);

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
  const [payoutDest, setPayoutDest] = useState("riya.sen@okicici");

  const effectiveRate = localAgency.commissionRate || defaultRate;
  const valuation = estimateValuation({
    category: valCategory,
    condition: valCondition,
    ageYears: Math.max(0, Number(valAge) || 0),
    basePrice: Math.max(500, Number(valBase) || 0),
    commissionRate: effectiveRate,
  });

  const completedCommissions = agencyDeals
    .filter((d) => d.status === "completed")
    .reduce((sum, d) => sum + d.commissionAmount, 0);
  const pendingCommissions = agencyDeals
    .filter((d) => d.status === "accepted" || d.status === "submitted")
    .reduce((sum, d) => sum + d.commissionAmount, 0);
  const withdrawnOrPendingPayouts = payoutRequests
    .filter((p) => p.status !== "rejected")
    .reduce((sum, p) => sum + p.amount, 0);
  const availablePayout = Math.max(0, completedCommissions - withdrawnOrPendingPayouts);

  const isApproved = localAgency.status === "approved" || serverData?.mine?.status === "approved";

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
                Status: <strong className="text-ink">{localAgency.status}</strong> ·{" "}
                {localAgency.tier}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Source, inspect, value, and trade on behalf of Falcon.
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Manage local seller leads, log standardized device and property inspections, submit
              buy/sell transactions, and track transparent prototype commissions.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {(
              [
                ["workbench", "Valuation & Deals"],
                ["leads", `Leads (${agencyLeads.length})`],
                ["inventory", `Inventory (${agencyInventory.length})`],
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
        <KpiCard label="Active sourcing leads" value={String(agencyLeads.length)} />
        <KpiCard
          label="Agency inventory"
          value={String(agencyInventory.filter((i) => i.status === "in-stock").length)}
          sub="units in stock"
        />
        <KpiCard
          label="Pending deal commissions"
          value={formatInr(pendingCommissions)}
          sub={`${effectiveRate}% partner rate`}
        />
        <KpiCard
          label="Available to withdraw"
          value={formatInr(availablePayout)}
          sub="Simulated payouts"
        />
      </div>

      {/* Prototype state switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-brand-soft/60 px-4 py-3 text-xs">
        <div className="flex items-center gap-2 text-ink">
          <ShieldCheck className="size-4 shrink-0 text-navy" />
          <span>
            <strong>Prototype Partner Mode:</strong> Previewing as{" "}
            <strong className="capitalize">{localAgency.status}</strong> partner (
            {localAgency.name}).
            {user && !user.isDevFallback ? " Connected to live account session." : ""}
          </span>
        </div>
        <div className="flex gap-2">
          {localAgency.status !== "approved" ? (
            <button
              type="button"
              onClick={() => {
                setLocalAgencyStatus("approved");
                setTab("workbench");
                toast.success("Prototype partner access activated");
              }}
              className="rounded-control bg-navy px-3 py-1.5 font-semibold text-surface"
            >
              Simulate Approved Partner
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setLocalAgencyStatus("none");
                setTab("apply");
                toast("Switched to new applicant view");
              }}
              className="rounded-control border border-line bg-surface px-3 py-1.5 font-semibold text-ink"
            >
              Preview Applicant Form
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: WORKBENCH (VALUATION + SUBMIT BUY/SELL DEAL) */}
      {tab === "workbench" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <Calculator className="size-4 text-navy" /> Inspection & Valuation Calculator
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
                  Commission ({effectiveRate}%)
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
                Partner approval is required before submitting deals. Apply in Partner Onboarding or
                toggle Simulated Approved Partner above.
              </div>
            ) : (
              <form
                className="space-y-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const amount = Number(dealAmount);
                  if (dealTitle.trim().length < 3 || !Number.isFinite(amount) || amount <= 0) {
                    toast("Enter valid product details and amount");
                    return;
                  }
                  setBusy(true);
                  try {
                    submitLocalDeal({
                      title: dealTitle.trim(),
                      direction: dealDirection,
                      amount,
                    });
                    if (user && !user.isDevFallback && serverData?.mine?.status === "approved") {
                      await submitDeal({
                        data: { title: dealTitle.trim(), direction: dealDirection, amount },
                      });
                    }
                    setDealTitle("");
                    setDealAmount("");
                    toast.success("Opportunity submitted for Falcon review");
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
              <div className="space-y-2">
                {agencyDeals.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between gap-3 rounded-control border border-line bg-paper px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{d.title}</p>
                      <p className="text-muted">
                        {d.direction.toUpperCase()} ·{" "}
                        <span className="font-mono tabular-nums">{formatInr(d.amount)}</span> · Comm{" "}
                        <span className="font-mono tabular-nums">
                          {formatInr(d.commissionAmount)}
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
            </div>
          </div>
        </div>
      ) : null}

      {/* TAB 2: SOURCING LEADS & INSPECTION PIPELINE */}
      {tab === "leads" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            className="space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-4 lg:self-start"
            onSubmit={(e) => {
              e.preventDefault();
              const asking = Number(leadAsking) || 10000;
              addAgencyLead({
                sellerName: leadSeller.trim(),
                itemTitle: leadTitle.trim(),
                category: "electronics",
                city: leadCity,
                askingPrice: asking,
                estimatedResale: Math.round(asking * 1.18),
                stage: "sourced",
                inspectionNotes: leadNotes.trim() || "Initial sourcing lead logged.",
              });
              setLeadSeller("");
              setLeadTitle("");
              setLeadAsking("");
              setLeadNotes("");
              toast.success("Lead added to pipeline");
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
              />
            </Field>
            <Field label="Item / asset">
              <input
                value={leadTitle}
                onChange={(e) => setLeadTitle(e.target.value)}
                className={fieldClass}
                placeholder="e.g. Canon EOS R6 Body"
                required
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
              className={cn(
                press,
                "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
              )}
            >
              Add lead
            </button>
          </form>

          <div className="space-y-3 lg:col-span-8">
            {agencyLeads.map((lead) => {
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
                        {lead.sellerName} · {lead.city} · {postedAgo(lead.createdAt)}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-ink">{lead.itemTitle}</h3>
                    </div>
                    <div className="text-right font-mono text-xs tabular-nums">
                      <p className="text-muted">Ask: {formatInr(lead.askingPrice)}</p>
                      <p className="font-bold text-navy">
                        Est. Resale: {formatInr(lead.estimatedResale)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted">{lead.inspectionNotes}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {stages.map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => {
                          updateLeadStage(lead.id, stage);
                          toast(`Lead moved to ${stage}`);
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
            })}
          </div>
        </div>
      ) : null}

      {/* TAB 3: INVENTORY */}
      {tab === "inventory" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            className="space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-4 lg:self-start"
            onSubmit={(e) => {
              e.preventDefault();
              addAgencyInventory({
                title: invTitle.trim(),
                category: invCategory,
                city: localAgency.city || "Mumbai",
                acquiredCost: Number(invCost) || 15000,
                listPrice: Number(invList) || 19500,
                grade: invGrade,
                status: "in-stock",
              });
              setInvTitle("");
              setInvCost("");
              setInvList("");
              toast.success("Inventory item recorded");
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
              className={cn(
                press,
                "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
              )}
            >
              Add to inventory
            </button>
          </form>

          <div className="overflow-x-auto rounded-card border border-line bg-surface lg:col-span-8">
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
                {agencyInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-paper/60">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">{item.title}</p>
                      <p className="text-[11px] text-muted">{item.city}</p>
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold">{item.grade}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">
                      {formatInr(item.acquiredCost)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-navy tabular-nums">
                      {formatInr(item.listPrice)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          setInventoryStatus(item.id, e.target.value as typeof item.status)
                        }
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
          </div>
        </div>
      ) : null}

      {/* TAB 4: COMMISSIONS & SIMULATED PAYOUTS */}
      {tab === "payouts" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-line bg-surface p-5 lg:col-span-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <IndianRupee className="size-4 text-navy" /> Request Simulated Payout
            </h2>
            <div className="rounded-control border border-line bg-paper p-4">
              <p className="text-xs text-muted">Available commission balance</p>
              <p className="mt-1 font-mono text-2xl font-bold text-navy tabular-nums">
                {formatInr(availablePayout)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                Transparent prototype simulation — no real bank settlement occurs.
              </p>
            </div>
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                const amt = Number(payoutAmount);
                if (!Number.isFinite(amt) || amt <= 0) {
                  toast("Enter payout amount");
                  return;
                }
                if (amt > availablePayout) {
                  toast("Amount exceeds available balance");
                  return;
                }
                requestPayout(amt, `${payoutDest} (Simulated)`);
                setPayoutAmount("");
                toast.success("Simulated payout request sent to Super Admin");
              }}
            >
              <Field label="Amount to withdraw (₹)">
                <input
                  inputMode="numeric"
                  value={payoutAmount}
                  onChange={(e) => setPayoutAmount(e.target.value.replace(/[^\d]/g, ""))}
                  placeholder={String(availablePayout || 1000)}
                  className={fieldClass}
                  required
                />
              </Field>
              <Field label="UPI ID or Bank Reference">
                <input
                  value={payoutDest}
                  onChange={(e) => setPayoutDest(e.target.value)}
                  className={fieldClass}
                  required
                />
              </Field>
              <button
                type="submit"
                disabled={availablePayout <= 0}
                className={cn(
                  press,
                  "h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface",
                )}
              >
                Submit payout request
              </button>
            </form>
          </div>

          <div className="space-y-3 rounded-card border border-line bg-surface p-5 lg:col-span-7">
            <h2 className="text-base font-bold text-ink">Commission & Payout Ledger</h2>
            <div className="space-y-2">
              {payoutRequests.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-control border border-line bg-paper px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-ink">{p.upiOrBank}</p>
                    <p className="text-muted">
                      {p.partnerName} · {postedAgo(p.createdAt)}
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
          </div>
        </div>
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
                  Inspect assets, propose Falcon buy/sell deals, and earn {defaultRate}% commission on
                  completed trades.
                </span>
              </li>
            </ol>
            {!user || user.isDevFallback ? (
              <div className="border-t border-line pt-4">
                <p className="mb-2 text-xs font-semibold text-muted">
                  Optional: sign in to sync your application with the server database
                </p>
                <FalconSignIn />
              </div>
            ) : null}
          </div>

          <form
            className="space-y-3.5 rounded-card border border-line bg-surface p-5 lg:col-span-7"
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const payload = {
                name: String(f.get("name")),
                phone: String(f.get("phone")),
                city: String(f.get("city")),
                experience: String(f.get("experience")),
              };
              setBusy(true);
              try {
                applyLocalAgency(payload);
                if (user && !user.isDevFallback) {
                  await applyAgency({ data: { ...payload, consent: true } });
                }
                toast.success("Partner application submitted (pending review)");
              } catch {
                toast.success("Prototype partner application recorded");
              } finally {
                setBusy(false);
              }
            }}
          >
            <h2 className="text-base font-bold text-ink">Apply to become a Falcon Partner</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  className={fieldClass}
                  name="name"
                  defaultValue={user?.displayName ?? localAgency.name}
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
                  defaultValue={localAgency.phone}
                  required
                />
              </Field>
            </div>
            <Field label="City / primary service area">
              <input
                className={fieldClass}
                name="city"
                defaultValue={localAgency.city}
                required
                minLength={2}
              />
            </Field>
            <Field label="Sourcing & inspection experience">
              <textarea
                className={cn(fieldClass, "h-24 resize-none py-2.5")}
                name="experience"
                defaultValue={localAgency.experience}
                required
                minLength={10}
              />
            </Field>
            <label className="flex items-start gap-2 text-xs text-muted">
              <input type="checkbox" required defaultChecked className="mt-0.5 accent-navy" />
              <span>
                I acknowledge that partner onboarding is subject to verification and prototype
                payouts are simulated.
              </span>
            </label>
            <button
              type="submit"
              disabled={busy}
              className={cn(
                press,
                "h-11 rounded-control bg-navy px-6 text-sm font-semibold text-surface",
              )}
            >
              Submit partner application
            </button>
          </form>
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
