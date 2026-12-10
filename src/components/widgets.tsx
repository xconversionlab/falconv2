import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  Armchair,
  Bike,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  ChevronLeft,
  Laptop,
  Refrigerator,
  Shirt,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { formatPrice, type Listing } from "@/lib/market/catalog";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  mobiles: Smartphone,
  vehicles: Car,
  electronics: Laptop,
  furniture: Armchair,
  fashion: Shirt,
  property: Building2,
  appliances: Refrigerator,
  sports: Bike,
  hobbies: BookOpen,
  jobs: Briefcase,
};

export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Smartphone;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function PriceTag({
  listing,
  className,
}: {
  listing: Pick<Listing, "price" | "kind">;
  className?: string;
}) {
  return (
    <span className={cn("font-mono tabular-nums font-semibold tracking-tight", className)}>
      {formatPrice(listing)}
    </span>
  );
}

export function BackButton({ onBack, light = false }: { onBack?: () => void; light?: boolean }) {
  const router = useRouter();
  const navigate = useNavigate();
  return (
    <button
      type="button"
      aria-label="Back"
      onClick={() => {
        if (onBack) {
          onBack();
          return;
        }
        if (router.history.canGoBack()) router.history.back();
        else void navigate({ to: "/" });
      }}
      className={cn(
        "grid min-h-11 min-w-11 place-items-center rounded-full transition-transform duration-150 ease-out active:scale-[0.96]",
        light ? "bg-surface/95 text-ink shadow-sheet backdrop-blur-sm" : "text-ink hover:bg-desk",
      )}
    >
      <ChevronLeft className="size-5" strokeWidth={2} />
    </button>
  );
}

export function ScreenHeader({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-line bg-surface/95 px-2 backdrop-blur-md md:px-4">
      <BackButton onBack={onBack} />
      <h1 className="min-w-0 flex-1 truncate text-base font-bold tracking-tight text-ink">
        {title}
      </h1>
      {right ? <div className="shrink-0 pr-1">{right}</div> : null}
    </header>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center px-6 py-16 text-center">
      <div className="grid size-14 place-items-center rounded-card border border-line bg-surface text-navy">
        {icon}
      </div>
      <h2 className="mt-5 text-lg font-bold tracking-tight text-ink">{title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function Avatar({ name }: { name: string }) {
  const letter = name.trim().charAt(0).toUpperCase() || "F";
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-surface">
      {letter}
    </span>
  );
}

export const press =
  "transition-transform duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

export function PrimaryButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        press,
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-surface whitespace-nowrap transition-colors hover:bg-navy/90",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        press,
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:bg-desk/60",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      {children}
    </label>
  );
}

export const fieldClass =
  "h-11 w-full rounded-control border border-line bg-surface px-3.5 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted focus:border-navy focus:shadow-[0_0_0_3px_rgb(10_61_122_/_0.12)]";

export function TextLink({
  to,
  children,
  className,
}: {
  to: "/" | "/sell" | "/saved" | "/ads" | "/chats" | "/account" | "/search" | "/real-estate" | "/agency" | "/premium" | "/admin";
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        press,
        "inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-surface whitespace-nowrap",
        className,
      )}
    >
      {children}
    </Link>
  );
}
