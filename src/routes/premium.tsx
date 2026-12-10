import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Check,
  CreditCard,
  Crown,
  Minus,
  Plus,
  Receipt,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { ScreenHeader, press } from "@/components/widgets";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import {
  FEATURED_BOOST_PRODUCT,
  PREMIUM_PLANS,
  formatInr,
  postedAgo,
  type Order,
  type PlanId,
} from "@/lib/market/catalog";
import {
  addToPremiumCartServer,
  cancelSubscriptionServer,
  getPremiumStateServer,
  simulatePremiumCheckoutServer,
  updatePremiumCartQtyServer,
} from "@/lib/market/premium-api";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/premium")({
  component: PremiumPage,
});

type BoostTarget = {
  id: string;
  label: string;
  kind: "Marketplace" | "Real Estate";
  featured: boolean;
};

function PremiumPage() {
  const { user } = useCurrentUserState();
  const cart = useMarket((s) => s.cart);
  const orders = useMarket((s) => s.orders);
  const subscriptions = useMarket((s) => s.subscriptions);
  const featuredFeeInr = useMarket((s) => s.platformSettings.featuredFeeInr);
  const viewer = useMarket((s) => s.viewer);

  const [ownTargets, setOwnTargets] = useState<BoostTarget[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<string>("");
  const [paymentMethod, setPaymentMethod] =
    useState<Order["paymentMethod"]>("Simulated UPI");
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [working, setWorking] = useState(false);

  const sync = useCallback(async () => {
    try {
      const data = await getPremiumStateServer();
      setOwnTargets(data.ownTargets);
      if (data.ownTargets.length) {
        const firstUnfeatured = data.ownTargets.find((t) => !t.featured);
        setSelectedTarget((prev) =>
          prev && data.ownTargets.some((t) => t.id === prev)
            ? prev
            : (firstUnfeatured?.id ?? data.ownTargets[0].id),
        );
      } else {
        setSelectedTarget("");
      }
      await useMarket.getState().refreshPremium();
    } catch {
      // keep current state
    }
  }, []);

  useEffect(() => {
    void sync();
  }, [sync, user?.id]);

  const activeSubIds = new Set(
    subscriptions.filter((s) => s.status === "active").map((s) => s.planId),
  );
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  const handleAddPlan = async (planId: PlanId) => {
    if (!viewer.userId) {
      toast.error("Please sign in to manage memberships");
      return;
    }
    setWorking(true);
    try {
      await addToPremiumCartServer({ data: { planId } });
      await sync();
      toast.success("Added package to cart");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add package");
    } finally {
      setWorking(false);
    }
  };

  const handleAddBoost = async () => {
    if (!viewer.userId) {
      toast.error("Please sign in to boost a listing");
      return;
    }
    if (!selectedTarget) {
      toast.error("Post an active ad or property first to boost it");
      return;
    }
    setWorking(true);
    try {
      await addToPremiumCartServer({
        data: { planId: "featured-boost", targetListingId: selectedTarget },
      });
      await sync();
      toast.success("Featured boost added to cart");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add boost");
    } finally {
      setWorking(false);
    }
  };

  const handleCheckout = async () => {
    setWorking(true);
    try {
      const res = await simulatePremiumCheckoutServer({ data: { paymentMethod } });
      setLastOrder(res.order);
      await Promise.all([sync(), useMarket.getState().hydratePlatform()]);
      toast.success(`Simulated checkout recorded · ${res.order.id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="min-h-full pb-12">
      <div className="md:hidden">
        <ScreenHeader
          title="Premium & Billing"
          right={
            <Link
              to="/account"
              search={{ section: "cart" }}
              className="px-2 text-xs font-semibold text-navy"
            >
              Cart ({cart.reduce((s, i) => s + i.qty, 0)})
            </Link>
          }
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Falcon Growth & Memberships
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Premium Plans, Boosts & Billing
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted">
              Unlock priority property site visits, agency inspection reports, auto-bumping seller
              tools, and multi-city storefront quotas.
            </p>
          </div>
          <div className="rounded-control border border-line bg-brand-soft px-3.5 py-2 text-xs font-medium text-navy">
            Simulated Billing Mode · Payments and GST invoices are simulated with zero real charge
          </div>
        </div>

        {/* Plans Grid */}
        <section className="mt-7">
          <h2 className="text-lg font-bold tracking-tight text-ink">
            Membership & Business Packages
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PREMIUM_PLANS.map((plan) => {
              const isSubscribed = activeSubIds.has(plan.id);
              const inCart = cart.some((c) => c.planId === plan.id);
              return (
                <article
                  key={plan.id}
                  className={cn(
                    "flex flex-col justify-between rounded-card border bg-surface p-5 card-elevated",
                    isSubscribed ? "border-navy" : "border-line",
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-ink">{plan.name}</h3>
                        <p className="mt-0.5 text-xs text-muted">{plan.audience}</p>
                      </div>
                      <Crown
                        className={cn(
                          "size-5 shrink-0",
                          isSubscribed ? "text-navy" : "text-brand",
                        )}
                      />
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5 border-b border-line pb-4">
                      <span className="font-mono text-2xl font-bold tabular-nums text-ink">
                        {formatInr(plan.price)}
                      </span>
                      <span className="text-xs text-muted">{plan.cadence}</span>
                    </div>

                    <dl className="mt-4 space-y-2 border-b border-line pb-4 text-xs">
                      {plan.limits.map((limit) => (
                        <div key={limit.label} className="flex items-center justify-between gap-2">
                          <dt className="text-muted">{limit.label}</dt>
                          <dd className="font-mono font-semibold tabular-nums text-ink">
                            {limit.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-4 space-y-2 text-xs text-ink">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-brand" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-2">
                    {isSubscribed ? (
                      <div className="flex h-11 items-center justify-center rounded-control border border-navy bg-brand-soft text-xs font-semibold text-navy">
                        Active subscription
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={working || inCart}
                        onClick={() => void handleAddPlan(plan.id)}
                        className={cn(
                          press,
                          "h-11 w-full rounded-control text-sm font-semibold transition-colors disabled:opacity-55",
                          inCart
                            ? "border border-navy bg-brand-soft text-navy"
                            : "bg-navy text-surface hover:bg-navy/90",
                        )}
                      >
                        {inCart ? "In Cart" : "Add to cart"}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Featured Boost + Interactive Cart & Checkout */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Boost Tool */}
            <div className="rounded-card border border-line bg-surface p-5 card-elevated">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-brand">Instant Visibility</p>
                  <h2 className="mt-0.5 text-lg font-bold text-ink">
                    {FEATURED_BOOST_PRODUCT.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Pin one of your active Marketplace ads or Real Estate properties to the Featured
                    strip for 14 days.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-xl font-bold tabular-nums text-navy">
                    {formatInr(featuredFeeInr)}
                  </p>
                  <p className="text-xs text-muted">per boost</p>
                </div>
              </div>

              {ownTargets.length === 0 ? (
                <p className="mt-4 rounded-control border border-line bg-paper p-3 text-xs text-muted">
                  {viewer.userId
                    ? "You have no active listings or properties eligible to boost yet. Post an ad or list a property first."
                    : "Sign in and post a listing or property to apply a Featured Boost."}
                </p>
              ) : (
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <select
                    aria-label="Select your listing or property to boost"
                    value={selectedTarget}
                    onChange={(e) => setSelectedTarget(e.target.value)}
                    className="h-11 flex-1 rounded-control border border-line bg-paper px-3 text-sm font-medium text-ink outline-none focus:border-navy"
                  >
                    {ownTargets.map((item) => (
                      <option key={item.id} value={item.id} disabled={item.featured}>
                        [{item.kind}] {item.label} {item.featured ? "(Currently Featured)" : ""}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={working || !selectedTarget}
                    onClick={() => void handleAddBoost()}
                    className={cn(
                      press,
                      "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-control bg-brand px-5 text-sm font-semibold text-surface hover:bg-brand/90 disabled:opacity-50",
                    )}
                  >
                    <Sparkles className="size-4" />
                    Add boost
                  </button>
                </div>
              )}
            </div>

            {/* Active Subscriptions */}
            <div className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-base font-bold text-ink">Active & Recent Memberships</h2>
              {subscriptions.length === 0 ? (
                <p className="mt-2 text-sm text-muted">No subscriptions yet.</p>
              ) : (
                <div className="mt-3 divide-y divide-line">
                  {subscriptions.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-ink">{sub.name}</p>
                        <p className="text-xs text-muted">
                          {formatInr(sub.price)} {sub.cadence} ·{" "}
                          {sub.status === "active"
                            ? `Renews ${sub.renewsOn}`
                            : "Cancelled"}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            sub.status === "active" ? "text-navy" : "text-muted",
                          )}
                        >
                          {sub.status === "active" ? "Active" : "Cancelled"}
                        </span>
                        {sub.status === "active" ? (
                          <button
                            type="button"
                            disabled={working}
                            onClick={async () => {
                              setWorking(true);
                              try {
                                await cancelSubscriptionServer({ data: { id: sub.id } });
                                await sync();
                                toast("Subscription cancelled");
                              } catch (err) {
                                toast.error(
                                  err instanceof Error ? err.message : "Could not cancel",
                                );
                              } finally {
                                setWorking(false);
                              }
                            }}
                            className="min-h-9 rounded-control border border-line px-3 text-xs font-semibold text-muted hover:text-ink"
                          >
                            Cancel
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Billing Ledger */}
            <div className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-ink">Invoices & Simulated Billing</h2>
                <Link
                  to="/account"
                  search={{ section: "billing" }}
                  className="text-xs font-semibold text-navy hover:underline"
                >
                  Full billing history
                </Link>
              </div>
              {orders.length === 0 ? (
                <p className="mt-2 text-sm text-muted">No simulated invoices yet.</p>
              ) : (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-line text-muted">
                        <th className="py-2 pr-3 font-semibold">Invoice</th>
                        <th className="py-2 pr-3 font-semibold">Items</th>
                        <th className="py-2 pr-3 font-semibold">Method</th>
                        <th className="py-2 text-right font-semibold">Total (incl. GST)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {orders.map((ord) => (
                        <tr key={ord.id}>
                          <td className="py-2.5 pr-3 font-mono font-semibold text-ink">
                            {ord.id}
                            <div className="font-sans text-[11px] font-normal text-muted">
                              {postedAgo(ord.createdAt)}
                            </div>
                          </td>
                          <td className="py-2.5 pr-3 text-ink">
                            {ord.items.map((i) => `${i.qty}× ${i.title}`).join(", ")}
                          </td>
                          <td className="py-2.5 pr-3 text-muted">{ord.paymentMethod}</td>
                          <td className="py-2.5 text-right font-mono font-semibold tabular-nums text-ink">
                            {formatInr(ord.total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right Sticky Cart & Checkout */}
          <aside className="lg:col-span-5">
            <div className="sticky top-20 rounded-card border border-line bg-surface p-5 card-elevated">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="text-base font-bold text-ink">Checkout Cart</h2>
                <span className="font-mono text-xs font-semibold text-muted">
                  {cart.reduce((s, i) => s + i.qty, 0)} items
                </span>
              </div>

              {!viewer.userId ? (
                <div className="pt-4">
                  <p className="mb-3 text-xs text-muted">Sign in to manage cart and checkout.</p>
                  <FalconSignIn />
                </div>
              ) : cart.length === 0 ? (
                <div className="py-8 text-center">
                  <CreditCard className="mx-auto size-8 text-muted" />
                  <p className="mt-2 text-sm font-semibold text-ink">Your cart is empty</p>
                  <p className="mt-1 text-xs text-muted">
                    Select a membership package or featured boost to test simulated checkout.
                  </p>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-line">
                    {cart.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink">{item.title}</p>
                          <p className="font-mono text-xs text-muted tabular-nums">
                            {formatInr(item.unitPrice)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={working}
                            aria-label="Decrease quantity"
                            onClick={async () => {
                              setWorking(true);
                              try {
                                await updatePremiumCartQtyServer({
                                  data: { id: item.id, qty: item.qty - 1 },
                                });
                                await sync();
                              } finally {
                                setWorking(false);
                              }
                            }}
                            className="grid size-8 place-items-center rounded-control border border-line hover:bg-paper"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            disabled={working || item.planId === "featured-boost"}
                            aria-label="Increase quantity"
                            onClick={async () => {
                              setWorking(true);
                              try {
                                await updatePremiumCartQtyServer({
                                  data: { id: item.id, qty: item.qty + 1 },
                                });
                                await sync();
                              } finally {
                                setWorking(false);
                              }
                            }}
                            className="grid size-8 place-items-center rounded-control border border-line hover:bg-paper disabled:opacity-40"
                          >
                            <Plus className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={working}
                            aria-label="Remove item"
                            onClick={async () => {
                              setWorking(true);
                              try {
                                await updatePremiumCartQtyServer({
                                  data: { id: item.id, qty: 0 },
                                });
                                await sync();
                              } finally {
                                setWorking(false);
                              }
                            }}
                            className="grid size-8 place-items-center rounded-control text-muted hover:text-ink"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 space-y-1.5 border-t border-line pt-3 text-sm">
                    <div className="flex justify-between text-muted">
                      <span>Subtotal</span>
                      <span className="font-mono tabular-nums">{formatInr(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Estimated GST (18%)</span>
                      <span className="font-mono tabular-nums">{formatInr(gst)}</span>
                    </div>
                    <div className="flex justify-between border-t border-line pt-2 text-base font-bold text-ink">
                      <span>Total payable</span>
                      <span className="font-mono tabular-nums">{formatInr(total)}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="mb-1.5 text-xs font-semibold text-muted">
                      Simulated Payment Method
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["Simulated UPI", "Simulated Card", "Agency Credit"] as const).map(
                        (method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={cn(
                              "min-h-10 rounded-control border px-2 text-xs font-semibold transition-colors",
                              paymentMethod === method
                                ? "border-navy bg-brand-soft text-navy"
                                : "border-line bg-paper text-muted hover:text-ink",
                            )}
                          >
                            {method.replace("Simulated ", "")}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={working}
                    onClick={() => void handleCheckout()}
                    className={cn(
                      press,
                      "mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-control bg-navy text-sm font-semibold text-surface hover:bg-navy/90",
                    )}
                  >
                    <ShieldCheck className="size-4" />
                    Complete Simulated Checkout · {formatInr(total)}
                  </button>
                  <p className="mt-2 text-center text-[11px] text-muted">
                    Simulated Checkout — No real payment is charged.
                  </p>
                </>
              )}

              {lastOrder ? (
                <div className="mt-4 rounded-control border border-navy/30 bg-brand-soft p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-navy">
                    <Receipt className="size-4" />
                    Simulated Receipt Issued · {lastOrder.id}
                  </div>
                  <p className="mt-1 text-ink">
                    Subscriptions and Featured Boosts in this order are now active on your account
                    record.
                  </p>
                </div>
              ) : null}
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
