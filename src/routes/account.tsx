import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  ClipboardList,
  Heart,
  BriefcaseBusiness,
  ShoppingCart,
  CreditCard,
  Crown,
  Handshake,
  MessageCircle,
  Bell,
  HelpCircle,
  Languages,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Field, fieldClass } from "@/components/widgets";
import { InstallCard } from "@/components/install-card";
import { CITIES } from "@/lib/market/catalog";
import { unreadTotal, useMarket } from "@/lib/market/store";
import { AgencyPanel } from "@/components/agency-panel";
import { authEnabled, signOut } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { FalconSignIn } from "@/components/falcon-sign-in";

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
  { label: "View cart", icon: ShoppingCart, section: "cart" },
  { label: "Purchased packages & billing", icon: CreditCard, section: "billing" },
  { label: "Become an Elite Buyer", icon: Crown, section: "buyer" },
  { label: "Become an Elite Seller", icon: Crown, section: "seller" },
  { label: "Become a Falcon Agency", icon: Handshake, section: "agency" },
  { label: "Notifications", icon: Bell, section: "notifications" },
  { label: "Help & safety", icon: HelpCircle, section: "help" },
  { label: "Select language / भाषा चुनें", icon: Languages, section: "language" },
  { label: "Settings", icon: Settings, section: "settings" },
  { label: "Account & logout", icon: LogOut, section: "session" },
] as const;
const row =
  "flex min-h-14 items-center gap-3 border-b border-line px-4 py-3 text-sm font-bold last:border-b-0";
function AccountPage() {
  const { section } = Route.useSearch();
  const saved = useMarket((s) => s.saved.length);
  const threads = useMarket((s) => s.threads);
  const unread = unreadTotal(threads);
  return (
    <div className="min-h-full pb-8">
      <header className="flex items-center gap-3 border-b border-line bg-surface p-4">
        <Link to={section ? "/account" : "/"} search={{}} aria-label="Back">
          <ArrowLeft className="size-6" />
        </Link>
        <span className="text-2xl font-extrabold text-navy">Falcon</span>
        <span className="ml-auto text-sm font-bold text-muted">{section ? "" : "Account"}</span>
      </header>
      {section ? (
        <main className="space-y-4 p-4">
          {section === "agency" ? (
            <AgencyPanel />
          ) : (
            <>
              <h1 className="text-xl font-extrabold">
                {options.find((o) => o.section === section)?.label}
              </h1>
              <SectionContent section={section} />
            </>
          )}
        </main>
      ) : (
        <div className="space-y-4 p-4">
          <div className="overflow-hidden rounded-card border border-line bg-surface">
            <Link className={row} to="/sell" search={{ edit: "" }}>
              <Camera className="size-5 text-navy" />
              Start selling
              <ChevronRight className="ml-auto size-4" />
            </Link>
            <Link className={row} to="/ads">
              <ClipboardList className="size-5 text-navy" />
              My ads
              <ChevronRight className="ml-auto size-4" />
            </Link>
            <Link className={row} to="/saved">
              <Heart className="size-5 text-navy" />
              Wishlist<span className="ml-auto">{saved}</span>
            </Link>
            {options.slice(0, 6).map((o) => (
              <Link
                key={o.section}
                className={row + (o.section === "agency" ? " bg-brand-soft" : "")}
                to="/account"
                search={{ section: o.section }}
              >
                <o.icon className="size-5 text-navy" />
                {o.label}
                <ChevronRight className="ml-auto size-4" />
              </Link>
            ))}
          </div>
          <div className="overflow-hidden rounded-card border border-line bg-surface">
            <Link className={row} to="/chats">
              <MessageCircle className="size-5 text-navy" />
              Chat<span className="ml-auto">{unread || ""}</span>
            </Link>
            {options.slice(6).map((o) => (
              <Link key={o.section} className={row} to="/account" search={{ section: o.section }}>
                <o.icon className="size-5 text-navy" />
                {o.label}
                <ChevronRight className="ml-auto size-4" />
              </Link>
            ))}
          </div>
          <InstallCard />
        </div>
      )}
    </div>
  );
}

function SectionContent({ section }: { section: Exclude<Section, "agency"> }) {
  const threads = useMarket((s) => s.threads);
  const { user, isPending } = useCurrentUserState();
  const [working, setWorking] = useState(false);
  if (section === "settings") return <ProfileSettings />;
  if (section === "help")
    return (
      <div className="space-y-3 rounded-card border border-line bg-surface p-4">
        <p>Meet in a busy place and inspect the product before paying.</p>
        <p>Never share an OTP or send an advance to an unknown seller.</p>
        <p>Use the listing report option to flag suspicious activity.</p>
        <p>Agency partners must never claim approval before Falcon reviews their application.</p>
      </div>
    );
  if (section === "notifications")
    return (
      <div className="space-y-2">
        {threads.filter((t) => t.unread > 0).length ? (
          threads
            .filter((t) => t.unread > 0)
            .map((t) => (
              <Link
                key={t.id}
                to="/chats/$id"
                params={{ id: t.id }}
                search={{ draft: "" }}
                className={row}
              >
                <Bell className="size-5 text-navy" />
                {t.unread} unread message(s)
                <ChevronRight className="ml-auto size-4" />
              </Link>
            ))
        ) : (
          <p className="text-muted">You're all caught up.</p>
        )}
      </div>
    );
  if (section === "language")
    return (
      <div className="rounded-card border border-line p-4">
        <p className="font-bold">English — current language</p>
        <p className="mt-2 text-sm text-muted">Additional translations are not available yet.</p>
      </div>
    );
  if (section === "session")
    return (
      <div className="space-y-3">
        {isPending ? (
          <p>Checking session…</p>
        ) : !authEnabled ? (
          <p>Account sign-in is disabled on this build.</p>
        ) : !user ? (
          <FalconSignIn />
        ) : (
          <>
            <p>{user.displayName ?? user.primaryEmail}</p>
            <button
              disabled={working}
              className="rounded-control bg-navy px-4 py-3 font-bold text-white"
              onClick={async () => {
                setWorking(true);
                try {
                  await signOut();
                  toast.success("Signed out");
                } catch {
                  toast.error("Sign-out failed");
                } finally {
                  setWorking(false);
                }
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    );
  const copy = {
    packages:
      "Business promotion packages will help sellers increase visibility and manage multiple ads.",
    cart: "No purchases can be added until package pricing and checkout are configured.",
    billing: "Billing is not connected. No payments are collected in this build.",
    buyer: "Elite Buyer is planned for priority discovery and guided purchases.",
    seller: "Elite Seller is planned for enhanced listing visibility and seller tools.",
  };
  return (
    <div className="space-y-3 rounded-card border border-line bg-surface p-4">
      <p>{copy[section]}</p>
      <p className="text-sm font-bold text-muted">Not available for purchase yet.</p>
      <Link to="/account" search={{ section: "agency" }} className="font-bold text-navy">
        Explore the agency opportunity
      </Link>
    </div>
  );
}
function ProfileSettings() {
  const profile = useMarket((s) => s.profile);
  const setProfile = useMarket((s) => s.setProfile);
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success("Saved on this device");
      }}
    >
      <Field label="Name">
        <input
          className={fieldClass}
          value={profile.name}
          onChange={(e) => setProfile({ name: e.target.value })}
          maxLength={40}
        />
      </Field>
      <Field label="Phone">
        <input
          className={fieldClass}
          value={profile.phone}
          onChange={(e) => setProfile({ phone: e.target.value })}
          inputMode="tel"
          maxLength={16}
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
      <Field label="Area">
        <input
          className={fieldClass}
          value={profile.area}
          onChange={(e) => setProfile({ area: e.target.value })}
          maxLength={40}
        />
      </Field>
      <button className="w-full rounded-control bg-navy p-3 font-bold text-white">
        Save details
      </button>
      <p className="text-xs text-muted">Marketplace profile is stored on this device.</p>
    </form>
  );
}
