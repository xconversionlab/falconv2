import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Camera,
  Check,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Crown,
  Handshake,
  Heart,
  HelpCircle,
  Languages,
  LogOut,
  MessageCircle,
  Minus,
  Plus,
  Settings,
  Shield,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AgencyPanel } from "@/components/agency-panel";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { InstallCard } from "@/components/install-card";
import { Avatar, BrandMark, Field, fieldClass, press } from "@/components/widgets";
import { authEnabled, signOut } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import {
  CITIES,
  PREMIUM_PLANS,
  formatInr,
  postedAgo,
  type Order,
} from "@/lib/market/catalog";
import { useT } from "@/lib/market/i18n";
import {
  listThreadsServer,
  updateProfileServer,
} from "@/lib/market/marketplace-api";
import {
  addToPremiumCartServer,
  cancelSubscriptionServer,
  simulatePremiumCheckoutServer,
  updatePremiumCartQtyServer,
} from "@/lib/market/premium-api";
import { unreadTotal, useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

const sections = [
  "agency",
  "packages",
  "cart",
  "billing",
  "buyer",
  "seller",
  "notifications",
  "help",
  "language",
  "settings",
  "session",
] as const;

type Section = (typeof sections)[number];

export const Route = createFileRoute("/account")({
  validateSearch: (search: Record<string, unknown>): { section?: Section } => ({
    section: sections.includes(search.section as Section) ? (search.section as Section) : undefined,
  }),
  component: AccountPage,
});

const options = [
  { label: "Business packages", icon: BriefcaseBusiness, section: "packages" },
  { label: "Become an Elite Buyer", icon: Crown, section: "buyer" },
  { label: "Become an Elite Seller", icon: Crown, section: "seller" },
  { label: "View cart", icon: ShoppingCart, section: "cart" },
  { label: "Purchased packages & billing", icon: CreditCard, section: "billing" },
  { label: "Falcon Agency Partner", icon: Handshake, section: "agency" },
  { label: "Notifications", icon: Bell, section: "notifications" },
  { label: "Help & safety", icon: HelpCircle, section: "help" },
  { label: "Select language / भाषा चुनें", icon: Languages, section: "language" },
  { label: "Profile settings", icon: Settings, section: "settings" },
  { label: "Account & sign-in", icon: LogOut, section: "session" },
] as const;

const row =
  "flex min-h-12 items-center gap-3 border-b border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper last:border-b-0";

function AccountPage() {
  const { section } = Route.useSearch();
  const { t } = useT();
  const profile = useMarket((s) => s.profile);
  const viewer = useMarket((s) => s.viewer);
  const city = useMarket((s) => s.city);
  const saved = useMarket((s) => s.saved.length);
  const savedProperties = useMarket((s) => s.savedProperties.length);
  const visits = useMarket((s) => s.siteVisits.filter((v) => v.status === "scheduled").length);
  const threads = useMarket((s) => s.threads);
  const cart = useMarket((s) => s.cart);
  const subscriptions = useMarket((s) => s.subscriptions.filter((sub) => sub.status === "active"));
  const cartCount = cart.length ? cart.reduce((sum, item) => sum + item.qty, 0) : viewer.cartCount;
  const unread = unreadTotal(threads, viewer.unreadCount);

  const activeLabel = options.find((o) => o.section === section)?.label;

  return (
    <div className="min-h-full pb-10">
      {/* Mobile Header */}
      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur-md md:hidden">
        <Link
          to={section ? "/account" : "/"}
          search={{}}
          aria-label="Back"
          className="grid size-10 place-items-center rounded-full hover:bg-desk"
        >
          <ArrowLeft className="size-5" />
        </Link>
        <BrandMark size="sm" />
        <span className="ml-auto text-xs font-semibold text-muted">
          {activeLabel ?? t("account")}
        </span>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-8">
        {/* Profile Banner */}
        <section className="rounded-card border border-line bg-surface p-5 card-elevated">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <Avatar name={profile.name || "Falcon Member"} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-semibold tracking-tight text-ink md:text-xl">
                    {profile.name || (viewer.userId ? "Falcon Member" : "Guest Visitor")}
                  </h1>
                  {subscriptions.length > 0 ? (
                    <span className="text-xs font-semibold text-navy">
                      · {subscriptions[0].name}
                    </span>
                  ) : null}
                  {viewer.verified ? (
                    <span className="text-xs font-semibold text-brand">· {t("verified")}</span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  {profile.area ? `${profile.area}, ` : ""}
                  {profile.city || city} · {viewer.userId ? viewer.tier : "Sign in to sync data"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {viewer.isAdmin ? (
                <Link
                  to="/admin"
                  className={cn(
                    press,
                    "inline-flex min-h-10 items-center gap-1.5 rounded-control border border-navy/30 bg-brand-soft px-3.5 text-xs font-semibold text-navy",
                  )}
                >
                  <Shield className="size-4" />
                  Super Admin Console
                </Link>
              ) : null}
              {!viewer.userId ? (
                <Link
                  to="/account"
                  search={{ section: "session" }}
                  className={cn(
                    press,
                    "inline-flex min-h-10 items-center gap-1.5 rounded-control bg-navy px-4 text-xs font-semibold text-surface",
                  )}
                >
                  {t("signIn")}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-4">
            <Link to="/saved" className="rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft">
              <p className="text-xs text-muted">{t("saved")}</p>
              <p className="mt-0.5 text-xl font-semibold tracking-tight text-ink tabular-nums">
                {saved + savedProperties}
              </p>
            </Link>
            <Link to="/chats" className="rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft">
              <p className="text-xs text-muted">{t("messages")}</p>
              <p className="mt-0.5 text-xl font-semibold tracking-tight text-ink tabular-nums">
                {unread}
              </p>
            </Link>
            <Link
              to="/real-estate"
              className="rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft"
            >
              <p className="text-xs text-muted">Site visits</p>
              <p className="mt-0.5 text-xl font-semibold tracking-tight text-ink tabular-nums">
                {visits}
              </p>
            </Link>
            <Link
              to="/account"
              search={{ section: "cart" }}
              className="rounded-control bg-paper px-3 py-2.5 hover:bg-brand-soft"
            >
              <p className="text-xs text-muted">{t("cart")}</p>
              <p className="mt-0.5 text-xl font-semibold tracking-tight text-ink tabular-nums">
                {cartCount}
              </p>
            </Link>
          </div>
        </section>

        {/* Desktop Split + Mobile Single-Stack */}
        <div className="mt-6 grid gap-6 md:grid-cols-12">
          <aside className={cn("space-y-4 md:col-span-5 lg:col-span-4", section ? "hidden md:block" : "block")}>
            <div className="overflow-hidden rounded-card border border-line bg-surface">
              <p className="border-b border-line bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                Commerce & Real Estate
              </p>
              <Link className={row} to="/sell" search={{ edit: "" }}>
                <Camera className="size-4 text-navy" />
                {t("postAd")}
                <ChevronRight className="ml-auto size-4 text-muted" />
              </Link>
              <Link className={row} to="/ads">
                <ClipboardList className="size-4 text-navy" />
                {t("myAds")}
                <ChevronRight className="ml-auto size-4 text-muted" />
              </Link>
              <Link className={row} to="/saved">
                <Heart className="size-4 text-navy" />
                {t("saved")}
                <span className="ml-auto font-mono text-xs text-muted tabular-nums">
                  {saved + savedProperties}
                </span>
              </Link>
              <Link className={row} to="/real-estate">
                <Building2 className="size-4 text-navy" />
                {t("realEstate")}
                <ChevronRight className="ml-auto size-4 text-muted" />
              </Link>
              <Link className={row} to="/chats">
                <MessageCircle className="size-4 text-navy" />
                {t("messages")}
                <span className="ml-auto font-mono text-xs text-navy tabular-nums">
                  {unread || ""}
                </span>
              </Link>
            </div>

            <div className="overflow-hidden rounded-card border border-line bg-surface">
              <p className="border-b border-line bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                Growth, Agency & Account
              </p>
              {options.map((o) => {
                const active = section === o.section;
                return (
                  <Link
                    key={o.section}
                    className={cn(
                      row,
                      active && "bg-brand-soft text-navy",
                      o.section === "agency" && !active && "bg-brand-soft/40",
                    )}
                    to="/account"
                    search={{ section: o.section }}
                  >
                    <o.icon className="size-4 text-navy" />
                    <span className="min-w-0 flex-1 truncate">{o.label}</span>
                    {o.section === "cart" && cartCount > 0 ? (
                      <span className="font-mono text-xs font-bold text-navy tabular-nums">
                        {cartCount}
                      </span>
                    ) : (
                      <ChevronRight className="size-4 shrink-0 text-muted" />
                    )}
                  </Link>
                );
              })}
              {viewer.isAdmin ? (
                <Link className={row} to="/admin">
                  <Shield className="size-4 text-navy" />
                  Super Admin Dashboard
                  <ChevronRight className="ml-auto size-4 text-muted" />
                </Link>
              ) : null}
            </div>

            <InstallCard />
          </aside>

          <main className={cn("md:col-span-7 lg:col-span-8", !section ? "hidden md:block" : "block")}>
            {!section ? (
              <div className="space-y-6">
                <div className="rounded-card border border-line bg-surface p-6">
                  <h2 className="text-base font-bold text-ink">Quick Workspace Shortcuts</h2>
                  <p className="mt-1 text-sm text-muted">
                    Select any menu item on the left to manage your Falcon profile, Premium
                    subscriptions, checkout cart, or Agency Partner workbench.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <Link
                      to="/account"
                      search={{ section: "agency" }}
                      className="rounded-card border border-line bg-paper p-4 hover:border-navy"
                    >
                      <Handshake className="size-5 text-navy" />
                      <p className="mt-2 font-bold text-ink">Falcon Agency Workbench</p>
                      <p className="mt-0.5 text-xs text-muted">
                        Inspect leads, compute valuations & track commissions.
                      </p>
                    </Link>
                    <Link
                      to="/premium"
                      className="rounded-card border border-line bg-paper p-4 hover:border-navy"
                    >
                      <Crown className="size-5 text-navy" />
                      <p className="mt-2 font-bold text-ink">Premium & Boosts</p>
                      <p className="mt-0.5 text-xs text-muted">
                        Compare Elite Buyer, Elite Seller & Developer packs.
                      </p>
                    </Link>
                    <Link
                      to="/real-estate"
                      className="rounded-card border border-line bg-paper p-4 hover:border-navy"
                    >
                      <CalendarClock className="size-5 text-navy" />
                      <p className="mt-2 font-bold text-ink">Scheduled Site Visits</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {visits} upcoming property walkthroughs scheduled.
                      </p>
                    </Link>
                    {viewer.isAdmin ? (
                      <Link
                        to="/admin"
                        className="rounded-card border border-line bg-paper p-4 hover:border-navy"
                      >
                        <Shield className="size-5 text-navy" />
                        <p className="mt-2 font-bold text-ink">Super Admin Console</p>
                        <p className="mt-0.5 text-xs text-muted">
                          Approve agencies, verify properties & configure fees.
                        </p>
                      </Link>
                    ) : (
                      <Link
                        to="/ads"
                        className="rounded-card border border-line bg-paper p-4 hover:border-navy"
                      >
                        <ClipboardList className="size-5 text-navy" />
                        <p className="mt-2 font-bold text-ink">Manage My Listings</p>
                        <p className="mt-0.5 text-xs text-muted">
                          Edit ads, mark sold, bump to top or purchase a boost.
                        </p>
                      </Link>
                    )}
                  </div>
                </div>
                <ProfileSettings />
              </div>
            ) : section === "agency" ? (
              <AgencyPanel />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-ink">{activeLabel}</h2>
                  <Link
                    to="/account"
                    search={{}}
                    className="text-xs font-semibold text-navy md:hidden"
                  >
                    All menu options
                  </Link>
                </div>
                <SectionContent section={section} />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function SectionContent({ section }: { section: Exclude<Section, "agency"> }) {
  const { t } = useT();
  const language = useMarket((s) => s.language);
  const setLanguage = useMarket((s) => s.setLanguage);
  const cart = useMarket((s) => s.cart);
  const orders = useMarket((s) => s.orders);
  const subscriptions = useMarket((s) => s.subscriptions);
  const viewer = useMarket((s) => s.viewer);
  const siteVisits = useMarket((s) => s.siteVisits);

  const { user, isPending } = useCurrentUserState();
  const [working, setWorking] = useState(false);
  const [payMethod, setPayMethod] = useState<Order["paymentMethod"]>("Simulated UPI");
  const [unreadThreads, setUnreadThreads] = useState<Array<{ id: string; unread: number; listingTitle: string }>>([]);

  useEffect(() => {
    if (section !== "notifications" || !viewer.userId) return;
    listThreadsServer()
      .then((rows) => {
        setUnreadThreads(
          rows
            .filter((th) => th.unread > 0)
            .map((th) => ({ id: th.id, unread: th.unread, listingTitle: th.listingTitle })),
        );
      })
      .catch(() => undefined);
  }, [section, viewer.userId]);

  if (section === "settings") return <ProfileSettings />;

  if (section === "help") {
    return (
      <div className="space-y-3 rounded-card border border-line bg-surface p-5 text-sm leading-relaxed text-ink">
        <p className="font-semibold text-navy">Marketplace & Real Estate Safety</p>
        <p>Meet in a well-lit public spot and inspect electronics or vehicles thoroughly before paying.</p>
        <p>Never share an OTP or pay an unverified advance before physically inspecting a product.</p>
        <p>For Real Estate, verify the property title and RERA details shown on the listing before transferring deposits.</p>
        <p>Falcon Agency partners can only source or quote deals on behalf of Falcon after Admin approval.</p>
      </div>
    );
  }

  if (section === "notifications") {
    const upcomingVisits = siteVisits.filter((v) => v.status === "scheduled");
    return (
      <div className="overflow-hidden rounded-card border border-line bg-surface">
        {unreadThreads.map((th) => (
          <Link
            key={th.id}
            to="/chats/$id"
            params={{ id: th.id }}
            search={{ draft: "" }}
            className={row}
          >
            <Bell className="size-4 text-navy" />
            <span>
              {th.unread} unread message(s) on {th.listingTitle}
            </span>
            <ChevronRight className="ml-auto size-4 text-muted" />
          </Link>
        ))}
        {upcomingVisits.map((v) => (
          <Link
            key={v.id}
            to="/property/$id"
            params={{ id: v.propertyId }}
            className={row}
          >
            <CalendarClock className="size-4 text-navy" />
            <span>
              Site visit scheduled: {v.propertyTitle} ({v.date} · {v.slot})
            </span>
            <ChevronRight className="ml-auto size-4 text-muted" />
          </Link>
        ))}
        {unreadThreads.length === 0 && upcomingVisits.length === 0 ? (
          <p className="p-5 text-sm text-muted">You are all caught up.</p>
        ) : null}
      </div>
    );
  }

  if (section === "language") {
    return (
      <div className="rounded-card border border-line bg-surface p-5">
        <p className="text-sm font-semibold text-ink">{t("languageTitle")}</p>
        <p className="mt-1 text-xs text-muted">{t("languageSaved")}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(
            [
              { id: "en", label: "English", sub: "Primary interface language" },
              { id: "hi", label: "हिन्दी (Hindi)", sub: "हिन्दी इंटरफ़ेस भाषा" },
            ] as const
          ).map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={async () => {
                await setLanguage(lang.id);
                toast.success(`Language set to ${lang.label}`);
              }}
              className={cn(
                "flex items-center justify-between rounded-control border p-4 text-left",
                language === lang.id
                  ? "border-navy bg-brand-soft text-navy"
                  : "border-line bg-paper text-ink",
              )}
            >
              <div>
                <p className="text-sm font-bold">{lang.label}</p>
                <p className="text-xs text-muted">{lang.sub}</p>
              </div>
              {language === lang.id ? <Check className="size-4" /> : null}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (section === "session") {
    return (
      <div className="space-y-4">
        {isPending ? (
          <div className="rounded-card border border-line bg-surface p-5 text-sm text-muted">
            Checking session…
          </div>
        ) : !authEnabled ? (
          <div className="rounded-card border border-line bg-surface p-5 text-sm text-muted">
            Authentication provider is not enabled on this deployment.
          </div>
        ) : !user ? (
          <FalconSignIn />
        ) : (
          <div className="rounded-card border border-line bg-surface p-5">
            <p className="text-xs font-semibold text-muted">Signed in account</p>
            <p className="mt-1 text-base font-bold text-ink">
              {user.displayName ?? user.primaryEmail}
            </p>
            {user.primaryEmail ? (
              <p className="text-xs text-muted">{user.primaryEmail}</p>
            ) : null}
            <button
              type="button"
              disabled={working}
              className={cn(
                press,
                "mt-4 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-surface",
              )}
              onClick={async () => {
                setWorking(true);
                try {
                  await signOut();
                  await useMarket.getState().hydratePlatform();
                  toast.success("Signed out");
                } catch {
                  toast.error("Sign-out failed");
                } finally {
                  setWorking(false);
                }
              }}
            >
              {t("signOut")}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (!viewer.userId) {
    return (
      <div className="space-y-4 rounded-card border border-line bg-surface p-5">
        <p className="text-sm font-semibold text-ink">Sign in to manage plans, cart, and billing</p>
        <FalconSignIn />
      </div>
    );
  }

  if (section === "cart") {
    const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;
    return (
      <div className="rounded-card border border-line bg-surface p-5">
        {cart.length === 0 ? (
          <div className="py-6 text-center">
            <ShoppingCart className="mx-auto size-8 text-muted" />
            <p className="mt-2 text-sm font-bold text-ink">Your cart is empty</p>
            <p className="mt-1 text-xs text-muted">
              Add an Elite package, business plan, or Featured Boost to test simulated checkout.
            </p>
            <Link
              to="/premium"
              className="mt-4 inline-flex min-h-10 items-center rounded-control bg-navy px-4 text-xs font-semibold text-surface"
            >
              Browse Premium Plans
            </Link>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-line">
              {cart.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{item.title}</p>
                    <p className="font-mono text-xs text-muted tabular-nums">
                      {formatInr(item.unitPrice)}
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
                          await useMarket.getState().refreshPremium();
                        } catch (err) {
                          toast.error(err instanceof Error ? err.message : "Failed to update cart");
                        } finally {
                          setWorking(false);
                        }
                      }}
                      className="grid size-8 place-items-center rounded-control border border-line"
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
                          await useMarket.getState().refreshPremium();
                        } catch (err) {
                          toast.error(err instanceof Error ? err.message : "Failed to update cart");
                        } finally {
                          setWorking(false);
                        }
                      }}
                      className="grid size-8 place-items-center rounded-control border border-line disabled:opacity-40"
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
                          await updatePremiumCartQtyServer({ data: { id: item.id, qty: 0 } });
                          await useMarket.getState().refreshPremium();
                        } catch (err) {
                          toast.error(err instanceof Error ? err.message : "Failed to remove item");
                        } finally {
                          setWorking(false);
                        }
                      }}
                      className="grid size-8 place-items-center text-muted hover:text-ink"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatInr(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>GST (18%)</span>
                <span className="font-mono tabular-nums">{formatInr(gst)}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-bold text-ink">
                <span>Total (Simulated)</span>
                <span className="font-mono tabular-nums">{formatInr(total)}</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {(["Simulated UPI", "Simulated Card", "Agency Credit"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayMethod(m)}
                  className={cn(
                    "min-h-10 rounded-control border text-xs font-semibold",
                    payMethod === m
                      ? "border-navy bg-brand-soft text-navy"
                      : "border-line bg-paper text-muted",
                  )}
                >
                  {m.replace("Simulated ", "")}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={working}
              onClick={async () => {
                setWorking(true);
                try {
                  const res = await simulatePremiumCheckoutServer({
                    data: { paymentMethod: payMethod },
                  });
                  await useMarket.getState().hydratePlatform();
                  toast.success(`Simulated checkout recorded · ${res.order.id}`);
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Checkout failed");
                } finally {
                  setWorking(false);
                }
              }}
              className={cn(
                press,
                "mt-4 h-12 w-full rounded-control bg-navy text-sm font-semibold text-surface",
              )}
            >
              Simulate Checkout · {formatInr(total)}
            </button>
            <p className="mt-2 text-center text-[11px] text-muted">
              Simulated Checkout — No real payment is processed or charged.
            </p>
          </>
        )}
      </div>
    );
  }

  if (section === "billing") {
    return (
      <div className="space-y-4">
        <div className="rounded-card border border-line bg-surface p-5">
          <h3 className="text-sm font-bold text-ink">Subscriptions</h3>
          {subscriptions.length === 0 ? (
            <p className="mt-2 text-xs text-muted">No subscriptions yet.</p>
          ) : (
            <div className="mt-3 divide-y divide-line">
              {subscriptions.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <p className="font-semibold text-ink">{sub.name}</p>
                    <p className="text-xs text-muted">
                      {formatInr(sub.price)} {sub.cadence} ·{" "}
                      {sub.status === "active" ? `Renews ${sub.renewsOn}` : "Cancelled"}
                    </p>
                  </div>
                  {sub.status === "active" ? (
                    <button
                      type="button"
                      disabled={working}
                      onClick={async () => {
                        setWorking(true);
                        try {
                          await cancelSubscriptionServer({ data: { id: sub.id } });
                          await useMarket.getState().hydratePlatform();
                          toast("Subscription cancelled");
                        } catch (err) {
                          toast.error(err instanceof Error ? err.message : "Could not cancel");
                        } finally {
                          setWorking(false);
                        }
                      }}
                      className="rounded-control border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
                    >
                      Cancel
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-muted">Cancelled</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-card border border-line bg-surface p-5">
          <h3 className="text-sm font-bold text-ink">Simulated GST Invoices</h3>
          {orders.length === 0 ? (
            <p className="mt-2 text-xs text-muted">No orders placed yet.</p>
          ) : (
            <div className="mt-3 divide-y divide-line">
              {orders.map((ord) => (
                <div key={ord.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-mono text-xs font-bold text-ink">{ord.id}</p>
                    <p className="text-xs text-muted">
                      {ord.items.map((i) => i.title).join(", ")} · {ord.paymentMethod} ·{" "}
                      {postedAgo(ord.createdAt)}
                    </p>
                  </div>
                  <span className="font-mono font-bold tabular-nums text-ink">
                    {formatInr(ord.total)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  const activeSubIds = new Set(
    subscriptions.filter((s) => s.status === "active").map((s) => s.planId),
  );
  const filteredPlans =
    section === "buyer"
      ? PREMIUM_PLANS.filter((p) => p.id === "elite-buyer")
      : section === "seller"
        ? PREMIUM_PLANS.filter((p) => p.id === "elite-seller")
        : PREMIUM_PLANS.filter((p) => p.id === "business-pro" || p.id === "developer-pack");

  return (
    <div className="space-y-4">
      {filteredPlans.map((plan) => {
        const active = activeSubIds.has(plan.id);
        const inCart = cart.some((c) => c.planId === plan.id);
        return (
          <div key={plan.id} className="rounded-card border border-line bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-ink">{plan.name}</h3>
                <p className="mt-0.5 text-xs text-muted">{plan.audience}</p>
              </div>
              <p className="font-mono text-xl font-bold tabular-nums text-navy">
                {formatInr(plan.price)}
                <span className="block text-right font-sans text-[11px] font-normal text-muted">
                  {plan.cadence}
                </span>
              </p>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-ink">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-3.5 text-brand" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {active ? (
                <span className="inline-flex min-h-10 items-center rounded-control border border-navy bg-brand-soft px-4 text-xs font-semibold text-navy">
                  Active plan
                </span>
              ) : (
                <button
                  type="button"
                  disabled={working || inCart}
                  onClick={async () => {
                    setWorking(true);
                    try {
                      await addToPremiumCartServer({ data: { planId: plan.id } });
                      await useMarket.getState().refreshPremium();
                      toast.success(`${plan.name} added to cart`);
                    } catch (err) {
                      toast.error(err instanceof Error ? err.message : "Could not add plan");
                    } finally {
                      setWorking(false);
                    }
                  }}
                  className={cn(
                    press,
                    "min-h-10 rounded-control bg-navy px-4 text-xs font-semibold text-surface disabled:opacity-50",
                  )}
                >
                  {inCart ? "In Cart" : "Add to cart"}
                </button>
              )}
              <Link
                to="/premium"
                className="inline-flex min-h-10 items-center rounded-control border border-line px-4 text-xs font-semibold text-ink"
              >
                Compare all plans
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProfileSettings() {
  const profile = useMarket((s) => s.profile);
  const viewer = useMarket((s) => s.viewer);
  const setProfile = useMarket((s) => s.setProfile);
  const [saving, setSaving] = useState(false);

  return (
    <form
      className="space-y-4 rounded-card border border-line bg-surface p-5"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!viewer.userId) {
          toast.error("Please sign in to save your profile to the database");
          return;
        }
        setSaving(true);
        try {
          await updateProfileServer({
            data: {
              name: profile.name.trim() || "Falcon Member",
              phone: profile.phone.trim(),
              city: profile.city || "Mumbai",
              area: profile.area.trim(),
            },
          });
          await useMarket.getState().hydratePlatform();
          toast.success("Profile saved to your account");
        } catch (err) {
          toast.error(err instanceof Error ? err.message : "Could not save profile");
        } finally {
          setSaving(false);
        }
      }}
    >
      <h3 className="text-base font-bold text-ink">Marketplace & Contact Details</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name">
          <input
            className={fieldClass}
            value={profile.name}
            onChange={(e) => setProfile({ name: e.target.value })}
            maxLength={60}
            required
          />
        </Field>
        <Field label="Phone">
          <input
            className={fieldClass}
            value={profile.phone}
            onChange={(e) => setProfile({ phone: e.target.value })}
            inputMode="tel"
            maxLength={20}
          />
        </Field>
        <Field label="City">
          <select
            className={fieldClass}
            value={profile.city}
            onChange={(e) => setProfile({ city: e.target.value })}
          >
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Neighbourhood / Area">
          <input
            className={fieldClass}
            value={profile.area}
            onChange={(e) => setProfile({ area: e.target.value })}
            maxLength={80}
          />
        </Field>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-muted">
          {viewer.userId
            ? "Synced with your Falcon account database."
            : "Sign in first to persist contact details."}
        </p>
        <button
          type="submit"
          disabled={saving}
          className={cn(
            press,
            "min-h-11 rounded-control bg-navy px-5 text-sm font-semibold text-surface",
          )}
        >
          {saving ? "Saving…" : "Save details"}
        </button>
      </div>
    </form>
  );
}
