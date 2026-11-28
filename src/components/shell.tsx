import { Link, useRouterState } from "@tanstack/react-router";
import { CircleUser, Home, LayoutGrid, MapPin, MessageCircle, Plus, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Toaster } from "sonner";
import { ALL_CITY, CITIES } from "@/lib/market/catalog";
import { unreadTotal, useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";
import { press } from "@/components/widgets";

function hideNav(pathname: string) {
  return (
    pathname.startsWith("/listing") ||
    pathname === "/sell" ||
    pathname.startsWith("/search") ||
    /^\/chats\/.+/.test(pathname)
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const scroller = useRef<HTMLDivElement>(null);
  const city = useMarket((state) => state.city);
  const threads = useMarket((state) => state.threads);
  const listings = useMarket((state) => state.listings);
  const locationOpen = useMarket((state) => state.locationOpen);
  const setLocationOpen = useMarket((state) => state.setLocationOpen);
  const setCity = useMarket((state) => state.setCity);
  const unread = unreadTotal(threads);
  const live = listings.filter((listing) => listing.status === "active").length;
  const navHidden = hideNav(pathname);

  useEffect(() => {
    void useMarket.persist.rehydrate();
  }, []);

  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex h-dvh w-full justify-center bg-desk text-ink">
      <aside className="hidden min-w-0 flex-col justify-center px-10 md:flex md:w-[22rem]">
        <img src="/falcon-logo.png" alt="Falcon" className="w-56 rounded-card bg-surface" />
        <h2 className="mt-6 text-3xl font-extrabold text-navy">Buy and sell nearby.</h2>
        <p className="mt-2 text-base text-muted">
          Post what you are done with, find what is close, and talk to the seller before you meet.
        </p>
        <ol className="mt-6 space-y-3 text-sm font-bold">
          {["Browse what is around you", "Message before you commit", "Mark it sold when it is gone"].map((step, index) => (
            <li key={step} className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-navy">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm font-extrabold text-navy tabular-nums">{live} live ads on the board</p>
      </aside>

      <div className="relative flex h-dvh w-full min-w-0 max-w-phone flex-col bg-paper shadow-sheet md:border-x md:border-line">
        <div ref={scroller} className={cn("min-h-0 flex-1 overflow-y-auto", navHidden ? "" : "pb-8")}>
          {children}
        </div>
        {navHidden ? null : <BottomNav pathname={pathname} unread={unread} />}
        {locationOpen ? (
          <div className="absolute inset-0 z-40 flex flex-col bg-paper">
            <div className="flex h-14 items-center gap-2 border-b border-line bg-paper/95 px-2 backdrop-blur-md">
              <button
                type="button"
                aria-label="Close"
                onClick={() => setLocationOpen(false)}
                className={cn(press, "grid size-11 place-items-center rounded-full")}
              >
                <X className="size-5" />
              </button>
              <h2 className="text-base font-extrabold">Choose a city</h2>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              <CityButton
                label={ALL_CITY}
                active={city === ALL_CITY}
                onClick={() => {
                  setCity(ALL_CITY);
                  setLocationOpen(false);
                }}
              />
              <p className="mt-4 mb-2 px-1 text-xs font-extrabold tracking-wide text-muted uppercase">Cities</p>
              <div className="space-y-1">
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
        ) : null}
      </div>
      <Toaster position="top-center" />
    </div>
  );
}

function CityButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        press,
        "flex h-12 w-full items-center gap-3 rounded-control px-3.5 text-left text-base font-bold transition-colors",
        active ? "bg-brand-soft text-navy ring-1 ring-brand/30" : "bg-surface text-ink",
      )}
    >
      <MapPin className="size-4 shrink-0 opacity-80" />
      {label}
    </button>
  );
}

function BottomNav({ pathname, unread }: { pathname: string; unread: number }) {
  const items = [
    { to: "/" as const, label: "Home", icon: Home, on: pathname === "/" || pathname.startsWith("/category") },
    { to: "/chats" as const, label: "Chats", icon: MessageCircle, on: pathname.startsWith("/chats"), badge: unread },
    { to: "/ads" as const, label: "My Ads", icon: LayoutGrid, on: pathname.startsWith("/ads") },
    { to: "/account" as const, label: "Account", icon: CircleUser, on: pathname.startsWith("/account") || pathname.startsWith("/saved") },
  ];
  const left = items.slice(0, 2);
  const right = items.slice(2);
  return (
    <nav className="safe-bottom grid grid-cols-5 border-t border-line bg-surface/95 px-1 pt-1.5 backdrop-blur-md" aria-label="Primary">
      {left.map((item) => (
        <NavTab key={item.to} to={item.to} label={item.label} icon={item.icon} on={item.on} badge={"badge" in item ? item.badge : 0} />
      ))}
      <Link
        to="/sell"
        search={{ edit: "" }}
        className={cn(press, "flex flex-col items-center gap-0.5 pb-1 text-xs font-extrabold text-muted")}
      >
        <span className="-mt-5 grid size-14 place-items-center rounded-full bg-brand text-navy shadow-[0_8px_24px_rgb(0_184_208_/_0.35)] ring-4 ring-surface">
          <Plus className="size-7" strokeWidth={2.5} />
        </span>
        Sell
      </Link>
      {right.map((item) => (
        <NavTab key={item.to} to={item.to} label={item.label} icon={item.icon} on={item.on} />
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
  to: "/" | "/chats" | "/ads" | "/account";
  label: string;
  icon: typeof Home;
  on: boolean;
  badge?: number;
}) {
  return (
    <Link
      to={to}
      aria-current={on ? "page" : undefined}
      className={cn(press, "flex flex-col items-center gap-0.5 pb-1 text-[11px] font-extrabold tracking-wide", on ? "text-navy" : "text-muted")}
    >
      <span className="relative grid size-8 place-items-center">
        <Icon className="size-5" strokeWidth={on ? 2.25 : 1.75} />
        {badge > 0 ? (
          <span className="absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-xs font-extrabold text-surface">
            {badge}
          </span>
        ) : null}
      </span>
      {label}
    </Link>
  );
}
