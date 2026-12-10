import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Flag,
  Handshake,
  LayoutDashboard,
  Lock,
  Package,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { signOut } from "@/lib/auth/client";
import { claimOwner } from "@/lib/market/owner-api";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { BrandMark, ScreenHeader, fieldClass, press } from "@/components/widgets";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import {
  adminModerateListingServer,
  adminModeratePropertyServer,
  adminReviewAgencyServer,
  adminReviewDealServer,
  adminReviewPayoutServer,
  adminUpdateAgencyRateServer,
  adminUpdatePlatformSettingsServer,
  adminUpdateUserServer,
  getAdminDashboardServer,
} from "@/lib/market/admin-api";
import { formatCompactInr, formatInr, postedAgo } from "@/lib/market/catalog";
import { cancelSubscriptionServer } from "@/lib/market/premium-api";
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
type AdminData = Awaited<ReturnType<typeof getAdminDashboardServer>>;

function AdminPage() {
  const { user, isPending } = useCurrentUserState();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [search, setSearch] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [invite, setInvite] = useState("");

  const [bannerDraft, setBannerDraft] = useState("");
  const [commissionDraft, setCommissionDraft] = useState("6");
  const [featuredFeeDraft, setFeaturedFeeDraft] = useState("299");
  const [visitDepositDraft, setVisitDepositDraft] = useState("0");

  const load = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getAdminDashboardServer();
      setData(res);
      setBannerDraft(res.settings.maintenanceBanner);
      setCommissionDraft(String(res.settings.commissionPercent));
      setFeaturedFeeDraft(String(res.settings.featuredFeeInr));
      setVisitDepositDraft(String(res.settings.siteVisitDepositInr));
    } catch (err) {
      setData(null);
      setErrorMsg(err instanceof Error ? err.message : "Forbidden");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPending) void load();
  }, [isPending, load, user?.id]);

  const runAction = async (fn: () => Promise<unknown>, okMsg: string) => {
    setBusy(true);
    try {
      await fn();
      await load();
      await useMarket.getState().hydratePlatform();
      toast.success(okMsg);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Operation failed");
    } finally {
      setBusy(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8" aria-busy="true">
        <div className="skel mb-6 h-8 w-48" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="skel h-28 rounded-card" />
          ))}
        </div>
        <div className="skel mt-6 h-64 rounded-card" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-12">
        <BrandMark />
        <div className="mt-6 mb-4 flex items-center gap-2 text-navy">
          <Lock className="size-5" />
          <h1 className="text-lg font-semibold tracking-tight">Super Admin</h1>
        </div>
        <p className="mb-4 text-sm text-muted">Register or sign in with an administrator account.</p>
        <FalconSignIn />
      </div>
    );
  }

  if (!data || errorMsg) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <div className="rounded-card border border-line bg-surface p-6 text-center">
          <Lock className="mx-auto size-8 text-navy" />
          <h1 className="mt-3 text-lg font-semibold tracking-tight text-ink">Access denied</h1>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Super Admin permissions are required to access Falcon governance tools.
          </p>
          <form className="mt-5 space-y-3 text-left" onSubmit={async e => {
            e.preventDefault(); setBusy(true);
            try { await claimOwner({data:{token:invite}}); setInvite(""); await load(); toast.success("Owner access activated"); }
            catch(err) { toast.error(err instanceof Error ? err.message : "Invitation failed"); }
            finally { setBusy(false); }
          }}>
            <label className="block text-sm font-medium text-ink">One-time owner invitation
              <input className={cn(fieldClass, "mt-1.5")} type="password" required value={invite} onChange={e=>setInvite(e.target.value)} autoComplete="off"/>
            </label>
            <button disabled={busy} className="h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface disabled:opacity-50">Activate owner access</button>
          </form>
          <Link
            to="/"
            className="mt-5 inline-flex h-10 items-center rounded-control bg-navy px-4 text-xs font-semibold text-surface"
          >
            Return to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const pendingApprovalsCount =
    data.agencies.filter((a) => a.status === "pending").length +
    data.deals.filter((d) => d.status === "submitted").length +
    data.properties.filter((p) => !p.verified).length +
    data.listings.filter((l) => l.flagged).length +
    data.payouts.filter((p) => p.status === "pending").length;

  const grossOrderVolume = data.orders.reduce((s, o) => s + o.total, 0);
  const commissionPool = data.deals
    .filter((d) => d.status === "completed")
    .reduce((s, d) => s + d.commission_amount, 0);

  return (
    <div className="min-h-dvh bg-paper lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-surface lg:flex">
        <Link to="/" className="flex h-16 items-center border-b border-line px-5">
          <BrandMark size="sm" />
        </Link>
        <p className="px-5 pt-5 pb-2 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          Console
        </p>
        <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-3 pb-4" aria-label="Admin sections">
          {ADMIN_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex min-h-10 items-center gap-2.5 rounded-control px-3 text-left text-sm font-medium transition-colors",
                  active ? "bg-navy text-surface" : "text-muted hover:bg-paper hover:text-ink",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.id === "approvals" && pendingApprovalsCount > 0 ? (
                  <span className="text-[11px] tabular-nums opacity-90">{pendingApprovalsCount}</span>
                ) : null}
              </button>
            );
          })}
        </nav>
        <div className="border-t border-line p-4">
          <p className="truncate text-xs text-muted">{user.primaryEmail ?? "Administrator"}</p>
          <button
            type="button"
            className="mt-2 text-xs font-semibold text-navy"
            onClick={() => void signOut("/admin")}
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="border-b border-line bg-surface lg:hidden">
          <ScreenHeader
            title="Super Admin"
            right={
              <button
                type="button"
                className="pr-2 text-xs font-semibold text-navy"
                onClick={() => void signOut("/admin")}
              >
                Sign out
              </button>
            }
          />
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 pb-3">
            {ADMIN_TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium",
                    active ? "bg-navy text-surface" : "bg-paper text-muted",
                  )}
                >
                  <Icon className="size-3.5" />
                  {item.label}
                  {item.id === "approvals" && pendingApprovalsCount > 0 ? (
                    <span className="tabular-nums">{pendingApprovalsCount}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
          <div className="border-b border-line pb-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-brand uppercase">
              Falcon operations
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              {ADMIN_TABS.find((item) => item.id === tab)?.label ?? "Super Admin"}
            </h1>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
              Governance for marketplace listings, real estate verification, agency commissions, and billing.
            </p>
          </div>

          <div className="mt-6">
          {tab === "overview" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                  label="Active Marketplace Ads"
                  value={String(data.listings.filter((l) => l.status === "active").length)}
                  sub={`${data.listings.filter((l) => l.verified_by_agency).length} agency verified`}
                />
                <MetricCard
                  label="Real Estate Inventory"
                  value={String(data.properties.length)}
                  sub={`${data.scheduledVisitCount} scheduled site visits`}
                />
                <MetricCard
                  label="Simulated Order Volume"
                  value={formatInr(grossOrderVolume)}
                  sub={`${data.subscriptions.filter((s) => s.status === "active").length} active subscriptions`}
                />
                <MetricCard
                  label="Pending Queue Items"
                  value={String(pendingApprovalsCount)}
                  sub={`Settled commission ${formatInr(commissionPool)}`}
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
                    {data.agencies
                      .filter((a) => a.status === "pending")
                      .map((a) => (
                        <div key={a.user_id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="font-semibold text-ink">Partner · {a.name}</p>
                            <p className="text-xs text-muted">{a.city}</p>
                          </div>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewAgencyServer({
                                    data: { targetUserId: a.user_id, status: "approved" },
                                  }),
                                "Partner approved",
                              )
                            }
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Approve
                          </button>
                        </div>
                      ))}
                    {data.properties
                      .filter((p) => !p.verified)
                      .map((p) => (
                        <div key={p.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="font-semibold text-ink">Verify Property · {p.title}</p>
                            <p className="text-xs text-muted">
                              {p.rera_id || "No RERA provided"} · {p.city}
                            </p>
                          </div>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminModeratePropertyServer({
                                    data: { id: p.id, verified: true },
                                  }),
                                "Property verified",
                              )
                            }
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Verify
                          </button>
                        </div>
                      ))}
                    {pendingApprovalsCount === 0 ? (
                      <p className="py-4 text-xs text-muted">
                        All partner applications, deals, payouts, and listings are clear.
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="rounded-card border border-line bg-surface p-5">
                  <h2 className="text-base font-bold text-ink">Latest Simulated Transactions</h2>
                  <div className="mt-3 divide-y divide-line text-sm">
                    {data.orders.length === 0 ? (
                      <p className="py-4 text-xs text-muted">No orders yet.</p>
                    ) : (
                      data.orders.slice(0, 5).map((o) => (
                        <div key={o.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="font-mono text-xs font-bold text-ink">{o.id}</p>
                            <p className="text-xs text-muted">
                              {o.items.map((i) => i.title).join(", ")} · {o.payment_method}
                            </p>
                          </div>
                          <span className="font-mono font-semibold tabular-nums text-ink">
                            {formatInr(o.total)}
                          </span>
                        </div>
                      ))
                    )}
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
                  {data.agencies.map((a) => (
                    <div
                      key={a.user_id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          {a.name} · {a.city}
                        </p>
                        <p className="text-xs text-muted">
                          Status: {a.status} · Commission {a.commission_rate}% · {a.tier}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {a.status !== "approved" && a.user_id !== data.currentAdminId ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewAgencyServer({
                                    data: { targetUserId: a.user_id, status: "approved" },
                                  }),
                                "Partner approved",
                              )
                            }
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Approve
                          </button>
                        ) : null}
                        {a.status === "approved" && a.user_id !== data.currentAdminId ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewAgencyServer({
                                    data: { targetUserId: a.user_id, status: "suspended" },
                                  }),
                                "Partner suspended",
                              )
                            }
                            className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted"
                          >
                            Suspend
                          </button>
                        ) : null}
                        {a.status === "pending" && a.user_id !== data.currentAdminId ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewAgencyServer({
                                    data: { targetUserId: a.user_id, status: "rejected" },
                                  }),
                                "Application rejected",
                              )
                            }
                            className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted"
                          >
                            Reject
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}

                  {data.deals.map((d) => (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          [{d.direction.toUpperCase()}] {d.title}
                        </p>
                        <p className="text-xs text-muted">
                          {d.partner_name} · {formatInr(d.amount)} · Comm ({d.commission_rate}%){" "}
                          {formatInr(d.commission_amount)} · Status: {d.status}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {d.status === "submitted" && d.user_id !== data.currentAdminId ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewDealServer({
                                    data: { id: d.id, status: "accepted" },
                                  }),
                                "Deal accepted",
                              )
                            }
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Accept
                          </button>
                        ) : null}
                        {d.status === "accepted" && d.user_id !== data.currentAdminId ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewDealServer({
                                    data: { id: d.id, status: "completed" },
                                  }),
                                "Deal completed & commission unlocked",
                              )
                            }
                            className="rounded-control bg-brand px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Mark Completed
                          </button>
                        ) : null}
                        {d.status !== "declined" &&
                        d.status !== "completed" &&
                        d.user_id !== data.currentAdminId ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewDealServer({
                                    data: { id: d.id, status: "declined" },
                                  }),
                                "Deal declined",
                              )
                            }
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
                  {data.properties
                    .filter((p) => !p.verified)
                    .map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-3 py-3">
                        <div>
                          <p className="font-semibold text-ink">{p.title}</p>
                          <p className="text-xs text-muted">
                            {p.rera_id || "No RERA"} · {p.locality}, {p.city}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() =>
                            void runAction(
                              () =>
                                adminModeratePropertyServer({
                                  data: { id: p.id, verified: true },
                                }),
                              "Property verified",
                            )
                          }
                          className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                        >
                          Verify Property
                        </button>
                      </div>
                    ))}
                  {data.payouts.map((pay) => (
                    <div
                      key={pay.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          Payout · {pay.partner_name} · {formatInr(pay.amount)}
                        </p>
                        <p className="text-xs text-muted">
                          {pay.upi_or_bank} · Status: {pay.status}
                        </p>
                      </div>
                      {pay.status === "pending" && pay.partner_user_id !== data.currentAdminId ? (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewPayoutServer({
                                    data: { id: pay.id, status: "simulated-paid" },
                                  }),
                                "Simulated payout marked paid",
                              )
                            }
                            className="rounded-control bg-navy px-3 py-1.5 text-xs font-semibold text-surface"
                          >
                            Approve Payout
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void runAction(
                                () =>
                                  adminReviewPayoutServer({
                                    data: { id: pay.id, status: "rejected" },
                                  }),
                                "Payout rejected",
                              )
                            }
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
                <table className="data-table">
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
                    {data.users.map((u) => (
                      <tr key={u.user_id}>
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-ink">{u.display_name}</p>
                          <p className="text-[11px] text-muted">{u.email || u.user_id}</p>
                        </td>
                        <td className="py-3 pr-3 text-ink">{u.city}</td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Role for ${u.display_name}`}
                            value={u.role}
                            disabled={busy || u.user_id === data.currentAdminId}
                            onChange={(e) =>
                              void runAction(
                                () =>
                                  adminUpdateUserServer({
                                    data: {
                                      targetUserId: u.user_id,
                                      role: e.target.value as typeof u.role,
                                    },
                                  }),
                                "User role updated",
                              )
                            }
                            className="rounded-control border border-line bg-paper px-2 py-1 text-xs font-semibold text-ink disabled:opacity-60"
                          >
                            {(["customer", "agency_partner", "broker", "admin"] as const).map(
                              (role) => (
                                <option key={role}>{role}</option>
                              ),
                            )}
                          </select>
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Tier for ${u.display_name}`}
                            value={u.tier}
                            disabled={busy}
                            onChange={(e) =>
                              void runAction(
                                () =>
                                  adminUpdateUserServer({
                                    data: {
                                      targetUserId: u.user_id,
                                      tier: e.target.value as
                                        | "Standard"
                                        | "Elite Buyer"
                                        | "Elite Seller"
                                        | "Business Pro"
                                        | "Developer Pack",
                                    },
                                  }),
                                "Tier updated",
                              )
                            }
                            className="rounded-control border border-line bg-paper px-2 py-1 text-xs font-semibold text-ink"
                          >
                            {(
                              [
                                "Standard",
                                "Elite Buyer",
                                "Elite Seller",
                                "Business Pro",
                                "Developer Pack",
                              ] as const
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
                              disabled={busy}
                              onClick={() =>
                                void runAction(
                                  () =>
                                    adminUpdateUserServer({
                                      data: { targetUserId: u.user_id, verified: !u.verified },
                                    }),
                                  u.verified ? "Verification removed" : "User verified",
                                )
                              }
                              className="rounded-control border border-line px-2.5 py-1 font-semibold text-ink hover:bg-paper"
                            >
                              {u.verified ? "Unverify" : "Verify"}
                            </button>
                            {u.user_id !== data.currentAdminId ? (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  void runAction(
                                    () =>
                                      adminUpdateUserServer({
                                        data: {
                                          targetUserId: u.user_id,
                                          status: u.status === "active" ? "suspended" : "active",
                                        },
                                      }),
                                    "Account status updated",
                                  )
                                }
                                className="rounded-control border border-line px-2.5 py-1 font-semibold text-muted hover:text-ink"
                              >
                                {u.status === "active" ? "Suspend" : "Restore"}
                              </button>
                            ) : null}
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
              {data.agencies.length === 0 ? (
                <div className="rounded-card border border-line bg-surface p-5 text-sm text-muted">
                  No agency partner applications yet.
                </div>
              ) : (
                data.agencies.map((a) => (
                  <div key={a.user_id} className="rounded-card border border-line bg-surface p-5">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <p className="text-xs text-muted">Partner</p>
                        <p className="mt-0.5 text-sm font-bold text-ink">
                          {a.name} · {a.city}
                        </p>
                        <p className="text-xs text-muted">
                          {a.tier} · Status: <strong className="capitalize">{a.status}</strong>
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {a.user_id !== data.currentAdminId ? (
                          <>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                void runAction(
                                  () =>
                                    adminReviewAgencyServer({
                                      data: { targetUserId: a.user_id, status: "approved" },
                                    }),
                                  "Approved",
                                )
                              }
                              className="rounded-control border border-line bg-paper px-2.5 py-1 text-xs font-semibold hover:border-navy"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                void runAction(
                                  () =>
                                    adminReviewAgencyServer({
                                      data: { targetUserId: a.user_id, status: "suspended" },
                                    }),
                                  "Suspended",
                                )
                              }
                              className="rounded-control border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-muted"
                            >
                              Suspend
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-muted">Self-approval disabled</span>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-muted">
                          Commission Rate (%)
                          <input
                            type="number"
                            min={1}
                            max={25}
                            defaultValue={a.commission_rate}
                            onBlur={(e) => {
                              const next = Math.max(1, Math.min(25, Number(e.target.value) || 6));
                              if (next !== a.commission_rate) {
                                void runAction(
                                  () =>
                                    adminUpdateAgencyRateServer({
                                      data: { targetUserId: a.user_id, commissionRate: next },
                                    }),
                                  "Commission rate updated",
                                );
                              }
                            }}
                            className={cn(fieldClass, "mt-1")}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                ))
              )}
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
                <table className="data-table">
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
                    {data.properties.map((p) => (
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
                          {formatCompactInr(p.price)}
                        </td>
                        <td className="py-3 pr-3 font-mono text-[11px] text-muted">
                          {p.rera_id || "—"}
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Status for ${p.title}`}
                            value={p.status}
                            disabled={busy}
                            onChange={(e) =>
                              void runAction(
                                () =>
                                  adminModeratePropertyServer({
                                    data: {
                                      id: p.id,
                                      status: e.target.value as "available" | "reserved" | "closed",
                                    },
                                  }),
                                "Property status updated",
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
                              disabled={busy}
                              onClick={() =>
                                void runAction(
                                  () =>
                                    adminModeratePropertyServer({
                                      data: { id: p.id, verified: !p.verified },
                                    }),
                                  p.verified ? "Verification removed" : "Property verified",
                                )
                              }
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
                              disabled={busy}
                              onClick={() =>
                                void runAction(
                                  () =>
                                    adminModeratePropertyServer({
                                      data: { id: p.id, featured: !p.featured },
                                    }),
                                  p.featured ? "Featured removed" : "Property featured (14d)",
                                )
                              }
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
                  Marketplace Listings ({data.listings.length})
                </h2>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by title or city…"
                  className={cn(fieldClass, "sm:max-w-xs")}
                />
              </div>
              <div className="mt-4 divide-y divide-line text-sm">
                {data.listings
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
                          disabled={busy}
                          onClick={() =>
                            void runAction(
                              () =>
                                adminModerateListingServer({
                                  data: { id: l.id, verifiedByAgency: !l.verified_by_agency },
                                }),
                              "Inspection status updated",
                            )
                          }
                          className={cn(
                            "inline-flex items-center gap-1 rounded-control border px-2.5 py-1.5 font-semibold",
                            l.verified_by_agency
                              ? "border-navy bg-brand-soft text-navy"
                              : "border-line text-muted",
                          )}
                        >
                          <CheckCircle2 className="size-3.5" />
                          {l.verified_by_agency ? "Inspected" : "Mark Inspected"}
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() =>
                            void runAction(
                              () =>
                                adminModerateListingServer({
                                  data: { id: l.id, featured: !l.featured },
                                }),
                              "Featured updated",
                            )
                          }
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
                          disabled={busy}
                          onClick={() =>
                            void runAction(
                              () =>
                                adminModerateListingServer({
                                  data: { id: l.id, flagged: !l.flagged },
                                }),
                              "Flag updated",
                            )
                          }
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
                          disabled={busy}
                          onClick={() =>
                            void runAction(
                              () =>
                                adminModerateListingServer({
                                  data: { id: l.id, remove: true },
                                }),
                              "Listing removed",
                            )
                          }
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
                  Simulated Orders & Invoices ({data.orders.length})
                </h2>
                <div className="mt-3 divide-y divide-line text-sm">
                  {data.orders.map((o) => (
                    <div key={o.id} className="flex items-center justify-between py-2.5">
                      <div>
                        <p className="font-mono text-xs font-bold text-ink">{o.id}</p>
                        <p className="text-xs text-muted">
                          {o.items.map((i) => i.title).join(", ")} · {o.payment_method}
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
                  {data.payouts.map((pay) => (
                    <div
                      key={pay.id}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <div>
                        <p className="font-semibold text-ink">
                          {pay.partner_name} · {formatInr(pay.amount)}
                        </p>
                        <p className="text-xs text-muted">
                          {pay.upi_or_bank} · {pay.status}
                        </p>
                      </div>
                      {pay.status === "pending" && pay.partner_user_id !== data.currentAdminId ? (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() =>
                            void runAction(
                              () =>
                                adminReviewPayoutServer({
                                  data: { id: pay.id, status: "simulated-paid" },
                                }),
                              "Simulated payout settled",
                            )
                          }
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
                {data.subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="font-semibold text-ink">
                        {sub.plan_name} · {sub.subscriber_name}
                      </p>
                      <p className="text-xs text-muted">
                        {formatInr(sub.price)} {sub.cadence} · Status: {sub.status} · Renews{" "}
                        {sub.renews_on}
                      </p>
                    </div>
                    {sub.status === "active" ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void runAction(
                            () => cancelSubscriptionServer({ data: { id: sub.id } }),
                            "Subscription cancelled",
                          )
                        }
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
                void runAction(
                  () =>
                    adminUpdatePlatformSettingsServer({
                      data: {
                        commissionPercent: Math.max(1, Math.min(25, Number(commissionDraft) || 6)),
                        featuredFeeInr: Math.max(49, Number(featuredFeeDraft) || 299),
                        siteVisitDepositInr: Math.max(0, Number(visitDepositDraft) || 0),
                        maintenanceBanner: bannerDraft.trim(),
                      },
                    }),
                  "Platform settings saved",
                );
              }}
            >
              <h2 className="text-base font-bold text-ink">Global Platform Settings</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-xs font-semibold text-ink">
                  Default Agency Commission (%)
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={commissionDraft}
                    onChange={(e) => setCommissionDraft(e.target.value)}
                    className={cn(fieldClass, "mt-1.5")}
                  />
                </label>
                <label className="block text-xs font-semibold text-ink">
                  Featured Boost Fee (₹)
                  <input
                    type="number"
                    min={49}
                    max={50000}
                    value={featuredFeeDraft}
                    onChange={(e) => setFeaturedFeeDraft(e.target.value)}
                    className={cn(fieldClass, "mt-1.5")}
                  />
                </label>
                <label className="block text-xs font-semibold text-ink">
                  Site Visit Deposit (₹)
                  <input
                    type="number"
                    min={0}
                    max={50000}
                    value={visitDepositDraft}
                    onChange={(e) => setVisitDepositDraft(e.target.value)}
                    className={cn(fieldClass, "mt-1.5")}
                  />
                </label>
              </div>
              <label className="block text-xs font-semibold text-ink">
                Global Announcement Banner (optional)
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
                  disabled={busy}
                  className={cn(
                    press,
                    "min-h-11 rounded-control bg-navy px-5 text-sm font-semibold text-surface",
                  )}
                >
                  Save settings
                </button>
              </div>
            </form>
          ) : null}
        </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <p className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-ink tabular-nums">{value}</p>
      <p className="mt-1.5 text-xs leading-relaxed text-muted">{sub}</p>
    </div>
  );
}
