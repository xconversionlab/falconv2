import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Flag,
  Handshake,
  LayoutDashboard,
  Package,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ScreenHeader, fieldClass, press } from "@/components/widgets";
import {
  DEFAULT_PLATFORM_SETTINGS,
  formatInr,
  formatPropertyPrice,
  postedAgo,
  type AdminUserRecord,
} from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

const ADMIN_TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "approvals", label: "Approvals", icon: ShieldCheck },
  { id: "users", label: "Users", icon: Users },
  { id: "agencies", label: "Agencies", icon: Handshake },
  { id: "properties", label: "Properties", icon: Building2 },
  { id: "listings", label: "Listings", icon: Package },
  { id: "transactions", label: "Transactions", icon: Wallet },
  { id: "subscriptions", label: "Subscriptions", icon: CreditCard },
  { id: "settings", label: "Platform Settings", icon: Settings },
] as const;

type AdminTab = (typeof ADMIN_TABS)[number]["id"];

function AdminPage() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [search, setSearch] = useState("");

  const listings = useMarket((s) => s.listings);
  const properties = useMarket((s) => s.properties);
  const siteVisits = useMarket((s) => s.siteVisits);
  const localAgency = useMarket((s) => s.localAgency);
  const agencyDeals = useMarket((s) => s.agencyDeals);
  const payoutRequests = useMarket((s) => s.payoutRequests);
  const orders = useMarket((s) => s.orders);
  const subscriptions = useMarket((s) => s.subscriptions);
  const adminUsers = useMarket((s) => s.adminUsers);
  const platformSettings = useMarket((s) => s.platformSettings);

  const setLocalAgencyStatus = useMarket((s) => s.setLocalAgencyStatus);
  const setLocalAgencyRate = useMarket((s) => s.setLocalAgencyRate);
  const reviewLocalDeal = useMarket((s) => s.reviewLocalDeal);
  const reviewPayout = useMarket((s) => s.reviewPayout);
  const togglePropertyVerified = useMarket((s) => s.togglePropertyVerified);
  const togglePropertyFeatured = useMarket((s) => s.togglePropertyFeatured);
  const setPropertyStatus = useMarket((s) => s.setPropertyStatus);
  const toggleListingVerified = useMarket((s) => s.toggleListingVerified);
  const toggleListingFeatured = useMarket((s) => s.toggleListingFeatured);
  const toggleListingFlag = useMarket((s) => s.toggleListingFlag);
  const removeListing = useMarket((s) => s.removeListing);
  const updateUserStatus = useMarket((s) => s.updateUserStatus);
  const updateUserTier = useMarket((s) => s.updateUserTier);
  const toggleUserVerified = useMarket((s) => s.toggleUserVerified);
  const cancelSubscription = useMarket((s) => s.cancelSubscription);
  const updatePlatformSettings = useMarket((s) => s.updatePlatformSettings);

  const [bannerDraft, setBannerDraft] = useState(platformSettings.maintenanceBanner);
  const [commissionDraft, setCommissionDraft] = useState(
    String(platformSettings.commissionPercent),
  );
  const [featuredFeeDraft, setFeaturedFeeDraft] = useState(String(platformSettings.featuredFeeInr));
  const [visitDepositDraft, setVisitDepositDraft] = useState(
    String(platformSettings.siteVisitDepositInr),
  );

  const pendingApprovalsCount =
    (localAgency.status === "pending" ? 1 : 0) +
    agencyDeals.filter((d) => d.status === "submitted").length +
    properties.filter((p) => !p.verified).length +
    listings.filter((l) => l.flagged).length +
    payoutRequests.filter((p) => p.status === "pending").length;

  const grossOrderVolume = orders.reduce((s, o) => s + o.total, 0);
  const commissionPool = agencyDeals
    .filter((d) => d.status === "completed")
    .reduce((s, d) => s + d.commissionAmount, 0);

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader title="Super Admin" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Falcon Operations Console
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">
              Super Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted">
              Central governance across Marketplace listings, Real Estate RERA verification, Falcon
              Agency commissions, and Premium billing.
            </p>
          </div>
          <div className="rounded-control border border-line bg-surface px-3.5 py-2 text-xs font-medium text-muted">
            Interactive Prototype Console · Changes update live across all tabs
          </div>
        </div>

        {/* Horizontal Tab Bar */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto border-b border-line pb-3">
          {ADMIN_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-control px-3.5 text-xs font-semibold transition-colors",
                  active
                    ? "bg-navy text-surface"
                    : "border border-line bg-surface text-muted hover:text-ink",
                )}
              >
                <Icon className="size-4" />
                {item.label}
                {item.id === "approvals" && pendingApprovalsCount > 0 ? (
                  <span className="font-mono text-[11px] opacity-90">
                    ({pendingApprovalsCount})
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Tab Views */}
        <div className="mt-6">
          {tab === "overview" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                  label="Active Marketplace Ads"
                  value={String(listings.filter((l) => l.status === "active").length)}
                  sub={`${listings.filter((l) => l.verifiedByAgency).length} agency verified`}
                />
                <MetricCard
                  label="Real Estate Inventory"
                  value={String(properties.length)}
                  sub={`${siteVisits.length} scheduled site visits`}
                />
                <MetricCard
                  label="Simulated Order Volume"
                  value={formatInr(grossOrderVolume)}
                  sub={`${subscriptions.filter((s) => s.status === "active").length} active subscriptions`}
                />
                <MetricCard
                  label="Pending Queue Items"
                  value={String(pendingApprovalsCount)}
                  sub={`Settled agency commission ${formatInr(commissionPool)}`}
                />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-card border border-line bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-ink">Needs Immediate Review</h2>
                    <button
                      type="button"
                      onClick={() => setTab("approvals")}
                      className="text-xs font-semibold text-navy hover:underline"
                    >
                      Open full queue
                    </button>
                  </div>
                  <div className="mt-3 divide-y divide-line text-sm">
                    {localAgency.status === "pending" ? (
                      <div className="flex items-center justify-between py-2.5">
                        <div>
                          <p className="font-semibold text-ink">
                            Partner Application · {localAgency.name}
                          </p>
                          <p className="text-xs text-muted">{localAgency.city}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setLocalAgencyStatus("approved");
                            toast.success("Partner approved");
                          }}
                          className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                        >
                          Approve
                        </button>
                      </div>
                    ) : null}
                    {properties
                      .filter((p) => !p.verified)
                      .map((p) => (
                        <div key={p.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="font-semibold text-ink">Verify RERA · {p.title}</p>
                            <p className="text-xs text-muted">
                              {p.reraId} · {p.city}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              togglePropertyVerified(p.id);
                              toast.success("Property RERA verified");
                            }}
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Verify
                          </button>
                        </div>
                      ))}
                    {agencyDeals
                      .filter((d) => d.status === "submitted")
                      .map((d) => (
                        <div key={d.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="font-semibold text-ink">{d.title}</p>
                            <p className="text-xs text-muted">
                              {d.partnerName} · {formatInr(d.amount)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              reviewLocalDeal(d.id, "accepted");
                              toast.success("Deal accepted");
                            }}
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Accept
                          </button>
                        </div>
                      ))}
                    {pendingApprovalsCount === 0 ? (
                      <p className="py-4 text-xs text-muted">
                        All partner applications, deals, and RERA listings are clear.
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="rounded-card border border-line bg-surface p-5">
                  <h2 className="text-base font-bold text-ink">Latest Simulated Transactions</h2>
                  <div className="mt-3 divide-y divide-line text-sm">
                    {orders.slice(0, 5).map((o) => (
                      <div key={o.id} className="flex items-center justify-between py-2.5">
                        <div>
                          <p className="font-mono text-xs font-bold text-ink">{o.id}</p>
                          <p className="text-xs text-muted">
                            {o.items.map((i) => i.title).join(", ")} · {o.paymentMethod}
                          </p>
                        </div>
                        <span className="font-mono font-semibold tabular-nums text-ink">
                          {formatInr(o.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "approvals" ? (
            <div className="space-y-6">
              <div className="rounded-card border border-line bg-surface p-5">
                <h2 className="text-base font-bold text-ink">
                  Agency Partner & Deal Approvals
                </h2>
                <div className="mt-3 divide-y divide-line text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-semibold text-ink">
                        {localAgency.name || "Unnamed Partner"} · {localAgency.city}
                      </p>
                      <p className="text-xs text-muted">
                        Status: {localAgency.status} · Commission {localAgency.commissionRate}%
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLocalAgencyStatus("approved");
                          toast.success("Agency approved");
                        }}
                        className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLocalAgencyStatus("suspended");
                          toast("Agency suspended");
                        }}
                        className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted"
                      >
                        Suspend
                      </button>
                    </div>
                  </div>

                  {agencyDeals.map((d) => (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          [{d.direction.toUpperCase()}] {d.title}
                        </p>
                        <p className="text-xs text-muted">
                          {d.partnerName} · {formatInr(d.amount)} · Commission{" "}
                          {formatInr(d.commissionAmount)} · Status: {d.status}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {d.status === "submitted" ? (
                          <button
                            type="button"
                            onClick={() => {
                              reviewLocalDeal(d.id, "accepted");
                              toast.success("Deal accepted");
                            }}
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Accept
                          </button>
                        ) : null}
                        {d.status === "accepted" ? (
                          <button
                            type="button"
                            onClick={() => {
                              reviewLocalDeal(d.id, "completed");
                              toast.success("Deal completed & commission unlocked");
                            }}
                            className="rounded-control bg-brand px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Mark Completed
                          </button>
                        ) : null}
                        {d.status !== "declined" && d.status !== "completed" ? (
                          <button
                            type="button"
                            onClick={() => {
                              reviewLocalDeal(d.id, "declined");
                              toast("Deal declined");
                            }}
                            className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted"
                          >
                            Decline
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-card border border-line bg-surface p-5">
                <h2 className="text-base font-bold text-ink">
                  Property Verification & Payout Queue
                </h2>
                <div className="mt-3 divide-y divide-line text-sm">
                  {properties
                    .filter((p) => !p.verified)
                    .map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-3 py-3">
                        <div>
                          <p className="font-semibold text-ink">{p.title}</p>
                          <p className="text-xs text-muted">
                            RERA {p.reraId} · {p.locality}, {p.city}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            togglePropertyVerified(p.id);
                            toast.success("Property verified");
                          }}
                          className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                        >
                          Verify RERA
                        </button>
                      </div>
                    ))}
                  {payoutRequests.map((pay) => (
                    <div
                      key={pay.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          Payout · {pay.partnerName} · {formatInr(pay.amount)}
                        </p>
                        <p className="text-xs text-muted">
                          {pay.upiOrBank} · Status: {pay.status}
                        </p>
                      </div>
                      {pay.status === "pending" ? (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              reviewPayout(pay.id, "simulated-paid");
                              toast.success("Simulated payout marked paid");
                            }}
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Approve Payout
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              reviewPayout(pay.id, "rejected");
                              toast("Payout rejected");
                            }}
                            className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted"
                          >
                            Reject
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {tab === "users" ? (
            <div className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-base font-bold text-ink">Platform Users & Roles</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-line text-muted">
                      <th className="py-2 pr-3 font-semibold">User</th>
                      <th className="py-2 pr-3 font-semibold">City</th>
                      <th className="py-2 pr-3 font-semibold">Role</th>
                      <th className="py-2 pr-3 font-semibold">Tier</th>
                      <th className="py-2 pr-3 font-semibold">Status</th>
                      <th className="py-2 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {adminUsers.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-ink">{u.name}</p>
                          <p className="text-[11px] text-muted">{u.email}</p>
                        </td>
                        <td className="py-3 pr-3 text-ink">{u.city}</td>
                        <td className="py-3 pr-3 capitalize text-muted">{u.role}</td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Tier for ${u.name}`}
                            value={u.tier}
                            onChange={(e) => {
                              updateUserTier(u.id, e.target.value as AdminUserRecord["tier"]);
                              toast.success("Tier updated");
                            }}
                            className="rounded-control border border-line bg-paper px-2 py-1 text-xs font-semibold text-ink"
                          >
                            {(
                              ["Standard", "Elite Buyer", "Elite Seller", "Business Pro"] as const
                            ).map((tier) => (
                              <option key={tier}>{tier}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className={cn(
                              "font-semibold",
                              u.status === "active" ? "text-navy" : "text-muted",
                            )}
                          >
                            {u.status}
                          </span>
                          {u.verified ? " · Verified" : ""}
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex gap-2">
                            <button
                              type="button"
                              onClick={() => toggleUserVerified(u.id)}
                              className="rounded-control border border-line px-2.5 py-1 font-semibold text-ink hover:bg-paper"
                            >
                              {u.verified ? "Unverify" : "Verify"}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateUserStatus(
                                  u.id,
                                  u.status === "active" ? "suspended" : "active",
                                )
                              }
                              className="rounded-control border border-line px-2.5 py-1 font-semibold text-muted hover:text-ink"
                            >
                              {u.status === "active" ? "Suspend" : "Restore"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {tab === "agencies" ? (
            <div className="space-y-4">
              <div className="rounded-card border border-line bg-surface p-5">
                <h2 className="text-base font-bold text-ink">Primary Partner Configuration</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs text-muted">Partner</p>
                    <p className="mt-0.5 text-sm font-bold text-ink">
                      {localAgency.name} · {localAgency.city}
                    </p>
                    <p className="text-xs text-muted">{localAgency.tier}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Status</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {(["pending", "approved", "suspended", "rejected"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => {
                            setLocalAgencyStatus(st);
                            toast.success(`Partner status set to ${st}`);
                          }}
                          className={cn(
                            "rounded-control border px-2.5 py-1 text-xs font-semibold capitalize",
                            localAgency.status === st
                              ? "border-navy bg-navy text-surface"
                              : "border-line bg-paper text-muted",
                          )}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-muted">
                      Partner Commission Rate (%)
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={localAgency.commissionRate}
                        onChange={(e) => setLocalAgencyRate(Number(e.target.value) || 6)}
                        className={cn(fieldClass, "mt-1")}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "properties" ? (
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-ink">Real Estate Moderation</h2>
                <Link
                  to="/real-estate"
                  className="text-xs font-semibold text-navy hover:underline"
                >
                  View public map
                </Link>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-line text-muted">
                      <th className="py-2 pr-3 font-semibold">Property</th>
                      <th className="py-2 pr-3 font-semibold">Price</th>
                      <th className="py-2 pr-3 font-semibold">RERA</th>
                      <th className="py-2 pr-3 font-semibold">Status</th>
                      <th className="py-2 text-right font-semibold">Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {properties.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 pr-3">
                          <Link
                            to="/property/$id"
                            params={{ id: p.id }}
                            className="font-semibold text-ink hover:underline"
                          >
                            {p.title}
                          </Link>
                          <p className="text-[11px] text-muted">
                            {p.locality}, {p.city} · {p.type} · {p.intent}
                          </p>
                        </td>
                        <td className="py-3 pr-3 font-mono font-semibold tabular-nums">
                          {formatPropertyPrice(p)}
                        </td>
                        <td className="py-3 pr-3 font-mono text-[11px] text-muted">{p.reraId}</td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Status for ${p.title}`}
                            value={p.status}
                            onChange={(e) =>
                              setPropertyStatus(
                                p.id,
                                e.target.value as "available" | "reserved" | "closed",
                              )
                            }
                            className="rounded-control border border-line bg-paper px-2 py-1 text-xs font-semibold"
                          >
                            <option value="available">available</option>
                            <option value="reserved">reserved</option>
                            <option value="closed">closed</option>
                          </select>
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => togglePropertyVerified(p.id)}
                              className={cn(
                                "rounded-control border px-2.5 py-1 font-semibold",
                                p.verified
                                  ? "border-navy bg-brand-soft text-navy"
                                  : "border-line text-muted",
                              )}
                            >
                              {p.verified ? "Verified" : "Verify"}
                            </button>
                            <button
                              type="button"
                              onClick={() => togglePropertyFeatured(p.id)}
                              className={cn(
                                "rounded-control border px-2.5 py-1 font-semibold",
                                p.featured
                                  ? "border-brand bg-brand text-surface"
                                  : "border-line text-muted",
                              )}
                            >
                              {p.featured ? "Featured" : "Feature"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {tab === "listings" ? (
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="text-base font-bold text-ink">
                  Marketplace Listings ({listings.length})
                </h2>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by title or city…"
                  className={cn(fieldClass, "sm:max-w-xs")}
                />
              </div>
              <div className="mt-4 divide-y divide-line text-sm">
                {listings
                  .filter((l) => {
                    const q = search.trim().toLowerCase();
                    if (!q) return true;
                    return `${l.title} ${l.city} ${l.category}`.toLowerCase().includes(q);
                  })
                  .map((l) => (
                    <div
                      key={l.id}
                      className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <Link
                          to="/listing/$id"
                          params={{ id: l.id }}
                          className="font-semibold text-ink hover:underline"
                        >
                          {l.title}
                        </Link>
                        <p className="text-xs text-muted">
                          {formatInr(l.price)} · {l.city} · {l.category} · {postedAgo(l.createdAt)}
                          {l.flagged ? " · Flagged" : ""}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        <button
                          type="button"
                          onClick={() => toggleListingVerified(l.id)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold",
                            l.verifiedByAgency
                              ? "border-navy bg-brand-soft text-navy"
                              : "border-line text-muted",
                          )}
                        >
                          <CheckCircle2 className="size-3.5" />
                          {l.verifiedByAgency ? "Inspected" : "Mark Inspected"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleListingFeatured(l.id)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold",
                            l.featured
                              ? "border-brand bg-brand text-surface"
                              : "border-line text-muted",
                          )}
                        >
                          <Sparkles className="size-3.5" />
                          {l.featured ? "Featured" : "Feature"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleListingFlag(l.id)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold",
                            l.flagged ? "border-navy bg-ink text-surface" : "border-line text-muted",
                          )}
                        >
                          <Flag className="size-3.5" />
                          {l.flagged ? "Clear Flag" : "Flag"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            removeListing(l.id);
                            toast("Listing removed");
                          }}
                          className="inline-flex items-center gap-1 rounded-control border border-line px-2.5 py-1.5 font-semibold text-muted hover:text-ink"
                        >
                          <XCircle className="size-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ) : null}

          {tab === "transactions" ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-card border border-line bg-surface p-5">
                <h2 className="text-base font-bold text-ink">
                  Simulated Orders & Invoices ({orders.length})
                </h2>
                <div className="mt-3 divide-y divide-line text-sm">
                  {orders.map((o) => (
                    <div key={o.id} className="flex items-center justify-between py-2.5">
                      <div>
                        <p className="font-mono text-xs font-bold text-ink">{o.id}</p>
                        <p className="text-xs text-muted">
                          {o.items.map((i) => i.title).join(", ")} · {o.paymentMethod}
                        </p>
                      </div>
                      <span className="font-mono font-bold tabular-nums text-ink">
                        {formatInr(o.total)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-card border border-line bg-surface p-5">
                <h2 className="text-base font-bold text-ink">
                  Agency Commission & Payout Ledger
                </h2>
                <div className="mt-3 divide-y divide-line text-sm">
                  {payoutRequests.map((pay) => (
                    <div
                      key={pay.id}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          {pay.partnerName} · {formatInr(pay.amount)}
                        </p>
                        <p className="text-xs text-muted">
                          {pay.upiOrBank} · {pay.status}
                        </p>
                      </div>
                      {pay.status === "pending" ? (
                        <button
                          type="button"
                          onClick={() => {
                            reviewPayout(pay.id, "simulated-paid");
                            toast.success("Simulated payout settled");
                          }}
                          className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                        >
                          Settle
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {tab === "subscriptions" ? (
            <div className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-base font-bold text-ink">Active & Historical Subscriptions</h2>
              <div className="mt-3 divide-y divide-line text-sm">
                {subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="font-semibold text-ink">
                        {sub.name} · {sub.subscriberName}
                      </p>
                      <p className="text-xs text-muted">
                        {formatInr(sub.price)} {sub.cadence} · Status: {sub.status} · Renews{" "}
                        {sub.renewsOn}
                      </p>
                    </div>
                    {sub.status === "active" ? (
                      <button
                        type="button"
                        onClick={() => {
                          cancelSubscription(sub.id);
                          toast("Subscription cancelled");
                        }}
                        className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
                      >
                        Cancel plan
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "settings" ? (
            <form
              className="max-w-2xl space-y-4 rounded-card border border-line bg-surface p-5"
              onSubmit={(e) => {
                e.preventDefault();
                updatePlatformSettings({
                  commissionPercent: Math.max(1, Math.min(25, Number(commissionDraft) || 6)),
                  featuredFeeInr: Math.max(49, Number(featuredFeeDraft) || 299),
                  siteVisitDepositInr: Math.max(0, Number(visitDepositDraft) || 0),
                  maintenanceBanner: bannerDraft.trim(),
                });
                toast.success("Platform settings saved");
              }}
            >
              <h2 className="text-base font-bold text-ink">Global Platform Settings</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-xs font-semibold text-ink">
                  Default Agency Commission (%)
                  <input
                    type="number"
                    value={commissionDraft}
                    onChange={(e) => setCommissionDraft(e.target.value)}
                    className={cn(fieldClass, "mt-1.5")}
                  />
                </label>
                <label className="block text-xs font-semibold text-ink">
                  Featured Boost Fee (₹)
                  <input
                    type="number"
                    value={featuredFeeDraft}
                    onChange={(e) => setFeaturedFeeDraft(e.target.value)}
                    className={cn(fieldClass, "mt-1.5")}
                  />
                </label>
                <label className="block text-xs font-semibold text-ink">
                  Site Visit Deposit (₹)
                  <input
                    type="number"
                    value={visitDepositDraft}
                    onChange={(e) => setVisitDepositDraft(e.target.value)}
                    className={cn(fieldClass, "mt-1.5")}
                  />
                </label>
              </div>
              <label className="block text-xs font-semibold text-ink">
                Global Announcement Banner (optional — appears at top of app)
                <input
                  value={bannerDraft}
                  onChange={(e) => setBannerDraft(e.target.value)}
                  placeholder="Leave empty to hide top banner"
                  className={cn(fieldClass, "mt-1.5")}
                />
              </label>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className={cn(
                    press,
                    "min-h-11 rounded-control bg-navy px-5 text-sm font-semibold text-surface",
                  )}
                >
                  Save settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updatePlatformSettings(DEFAULT_PLATFORM_SETTINGS);
                    setCommissionDraft(String(DEFAULT_PLATFORM_SETTINGS.commissionPercent));
                    setFeaturedFeeDraft(String(DEFAULT_PLATFORM_SETTINGS.featuredFeeInr));
                    setVisitDepositDraft(String(DEFAULT_PLATFORM_SETTINGS.siteVisitDepositInr));
                    setBannerDraft(DEFAULT_PLATFORM_SETTINGS.maintenanceBanner);
                    toast("Restored default settings");
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line px-4 text-xs font-semibold text-muted hover:text-ink"
                >
                  <RotateCcw className="size-3.5" />
                  Restore defaults
                </button>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4 card-elevated">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-ink">{value}</p>
      <p className="mt-1 text-xs text-muted">{sub}</p>
    </div>
  );
}
