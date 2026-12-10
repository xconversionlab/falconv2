import { Link, useRouterState } from "@tanstack/react-router";
import {
  Building2,
  CircleUser,
  Home,
  MapPin,
  MessageCircle,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Toaster } from "sonner";
import { press } from "@/components/widgets";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { ALL_CITY, CITIES } from "@/lib/market/catalog";
import { useT } from "@/lib/market/i18n";
import { unreadTotal, useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

function hideMobileNav(pathname: string) {
  return (
    pathname.startsWith("/listing") ||
    pathname.startsWith("/property") ||
    pathname === "/sell" ||
    pathname.startsWith("/search") ||
    /^\/chats\/.+/.test(pathname)
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const scroller = useRef<HTMLDivElement>(null);
  const { user } = useCurrentUserState();
  const { t } = useT();

  const city = useMarket((state) => state.city);
  const threads = useMarket((state) => state.threads);
  const cart = useMarket((state) => state.cart);
  const viewer = useMarket((state) => state.viewer);
  const banner = useMarket((state) => state.platformSettings.maintenanceBanner);
  const locationOpen = useMarket((state) => state.locationOpen);
  const setLocationOpen = useMarket((state) => state.setLocationOpen);
  const setCity = useMarket((state) => state.setCity);

  const cartCount = cart.length ? cart.reduce((s, i) => s + i.qty, 0) : viewer.cartCount;
  const unread = unreadTotal(threads, viewer.unreadCount);
  const navHidden = hideMobileNav(pathname);

  useEffect(() => {
    void Promise.resolve(useMarket.persist.rehydrate()).finally(() => {
      void useMarket.getState().hydratePlatform();
    });
  }, []);

  useEffect(() => {
    void useMarket.getState().hydratePlatform();
  }, [user?.id]);

  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
  }, [pathname]);

  if (pathname === "/admin") return <div className="min-h-dvh bg-paper text-ink">{children}<Toaster position="top-center" /></div>;

  return (
    <div className="flex min-h-dvh w-full flex-col bg-paper text-ink">
      {banner ? (
        <div className="border-b border-line bg-navy px-4 py-1.5 text-center text-xs font-medium text-surface">
          {banner}
        </div>
      ) : null}

      {/* Desktop Top Bar */}
      <header className="sticky top-0 z-30 hidden h-16 border-b border-line bg-surface/95 backdrop-blur-md md:block">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-lg font-extrabold tracking-tight text-navy whitespace-nowrap"
          >
            <svg
              viewBox="0 0 32 32"
              className="size-7 shrink-0"
              aria-hidden="true"
              fill="none"
            >
              <rect width="32" height="32" rx="8" fill="#0A3D7A" />
              <path
                d="M8 21L15.5 9.5L19 14.5L24 10.5L18.5 22.5H13.5L16.2 16.8L12.5 21H8Z"
                fill="#0099B8"
              />
            </svg>
            <span>Falcon</span>
          </Link>

          <nav
            className="flex items-center gap-7 text-sm font-semibold text-muted"
            aria-label="Primary desktop navigation"
          >
            <DesktopNavLink
              to="/"
              active={
                pathname === "/" || pathname.startsWith("/category") || pathname.startsWith("/search")
              }
            >
              {t("marketplace")}
            </DesktopNavLink>
            <DesktopNavLink
              to="/real-estate"
              active={pathname.startsWith("/real-estate") || pathname.startsWith("/property")}
            >
              {t("realEstate")}
            </DesktopNavLink>
            <DesktopNavLink to="/agency" active={pathname.startsWith("/agency")}>
              {t("agency")}
            </DesktopNavLink>
            <DesktopNavLink to="/premium" active={pathname.startsWith("/premium")}>
              {t("premium")}
            </DesktopNavLink>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/chats"
              aria-label={t("messages")}
              className="relative grid size-10 place-items-center rounded-control text-muted transition-colors hover:bg-desk hover:text-ink"
            >
              <MessageCircle className="size-5" />
              {unread > 0 ? (
                <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand" />
              ) : null}
            </Link>
            <Link
              to="/account"
              search={{ section: "cart" }}
              aria-label={t("cart")}
              className="relative grid size-10 place-items-center rounded-control text-muted transition-colors hover:bg-desk hover:text-ink"
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-navy px-1 font-mono text-[10px] font-semibold text-surface">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <Link
              to="/account"
              search={{}}
              aria-label={t("account")}
              className={cn(
                "grid size-10 place-items-center rounded-control transition-colors hover:bg-desk",
                pathname.startsWith("/account") ? "bg-brand-soft text-navy" : "text-muted hover:text-ink",
              )}
            >
              <CircleUser className="size-5" />
            </Link>
            <Link
              to="/sell"
              search={{ edit: "" }}
              className={cn(
                press,
                "inline-flex h-10 items-center gap-1.5 rounded-control bg-navy px-4 text-sm font-semibold text-surface whitespace-nowrap shrink-0 hover:bg-navy/90",
              )}
            >
              <Plus className="size-4" />
              {t("postAd")}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <div
        ref={scroller}
        className={cn(
          "mx-auto w-full flex-1",
          navHidden ? "pb-4 md:pb-10" : "pb-24 md:pb-12",
        )}
      >
        {children}
      </div>

      {/* Mobile Bottom Navigation */}
      {navHidden ? null : <BottomNav pathname={pathname} unread={unread} />}

      {/* City Selector Sheet / Modal */}
      {locationOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs md:items-center">
          <div className="flex max-h-[82dvh] w-full flex-col rounded-t-card bg-surface shadow-sheet md:max-w-md md:rounded-card">
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <h2 className="text-base font-bold text-ink">{t("selectLocation")}</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setLocationOpen(false)}
                className={cn(press, "grid size-11 place-items-center rounded-full hover:bg-desk")}
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              <CityButton
                label={ALL_CITY}
                active={city === ALL_CITY}
                onClick={() => {
                  setCity(ALL_CITY);
                  setLocationOpen(false);
                }}
              />
              <p className="mt-4 mb-2 px-1 text-xs font-semibold text-muted">{t("majorCities")}</p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {CITIES.map((name) => (
                  <CityButton
                    key={name}
                    label={name}
                    active={city === name}
                    onClick={() => {
                      setCity(name);
                      setLocationOpen(false);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <Toaster position="top-center" />
    </div>
  );
}

function DesktopNavLink({
  to,
  active,
  children,
}: {
  to: "/" | "/real-estate" | "/agency" | "/premium";
  active: boolean;
  children: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "relative py-5 text-sm whitespace-nowrap shrink-0 transition-colors hover:text-ink",
        active ? "text-navy font-bold" : "text-muted font-medium",
      )}
    >
      {children}
      {active ? (
        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-navy" aria-hidden="true" />
      ) : null}
    </Link>
  );
}

function CityButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        press,
        "flex min-h-11 w-full items-center gap-2.5 rounded-control border px-3.5 text-left text-sm font-semibold transition-colors",
        active
          ? "border-navy bg-brand-soft text-navy"
          : "border-line bg-surface text-ink hover:bg-paper",
      )}
    >
      <MapPin className="size-4 shrink-0 opacity-75" />
      <span className="truncate">{label}</span>
    </button>
  );
}

function BottomNav({ pathname, unread }: { pathname: string; unread: number }) {
  const { t } = useT();
  const items = [
    {
      to: "/" as const,
      label: t("market"),
      icon: Home,
      on: pathname === "/" || pathname.startsWith("/category"),
    },
    {
      to: "/real-estate" as const,
      label: t("estate"),
      icon: Building2,
      on: pathname.startsWith("/real-estate") || pathname.startsWith("/property"),
    },
    {
      to: "/chats" as const,
      label: t("chats"),
      icon: MessageCircle,
      on: pathname.startsWith("/chats"),
      badge: unread,
    },
    {
      to: "/account" as const,
      label: t("account"),
      icon: CircleUser,
      on:
        pathname.startsWith("/account") ||
        pathname.startsWith("/saved") ||
        pathname.startsWith("/ads") ||
        pathname.startsWith("/agency") ||
        pathname.startsWith("/premium") ||
        pathname.startsWith("/admin"),
    },
  ];
  const left = items.slice(0, 2);
  const right = items.slice(2);
  return (
    <nav
      className="safe-bottom fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-surface/95 px-1 pt-1.5 backdrop-blur-md md:hidden"
      aria-label="Primary mobile navigation"
    >
      {left.map((item) => (
        <NavTab
          key={item.to}
          to={item.to}
          label={item.label}
          icon={item.icon}
          on={item.on}
        />
      ))}
      <Link
        to="/sell"
        search={{ edit: "" }}
        className={cn(
          press,
          "flex flex-col items-center gap-0.5 pb-1 text-[11px] font-semibold text-muted",
        )}
      >
        <span className="-mt-4 grid size-12 place-items-center rounded-full bg-navy text-surface shadow-fab ring-4 ring-surface">
          <Plus className="size-6" strokeWidth={2.25} />
        </span>
        {t("sell")}
      </Link>
      {right.map((item) => (
        <NavTab
          key={item.to}
          to={item.to}
          label={item.label}
          icon={item.icon}
          on={item.on}
          badge={"badge" in item ? item.badge : 0}
        />
      ))}
    </nav>
  );
}

function NavTab({
  to,
  label,
  icon: Icon,
  on,
  badge = 0,
}: {
  to: "/" | "/real-estate" | "/chats" | "/account";
  label: string;
  icon: typeof Home;
  on: boolean;
  badge?: number;
}) {
  return (
    <Link
      to={to}
      search={to === "/account" ? {} : undefined}
      aria-current={on ? "page" : undefined}
      className={cn(
        press,
        "flex min-h-11 flex-col items-center justify-center gap-0.5 pb-0.5 text-[11px] font-semibold whitespace-nowrap",
        on ? "text-navy" : "text-muted",
      )}
    >
      <span className="relative grid size-7 place-items-center">
        <Icon className="size-5" strokeWidth={on ? 2.25 : 1.75} />
        {badge > 0 ? (
          <span className="absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 font-mono text-[10px] font-semibold text-surface">
            {badge}
          </span>
        ) : null}
      </span>
      {label}
    </Link>
  );
}
