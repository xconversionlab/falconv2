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
    <span className={cn("font-semibold tracking-tight tabular-nums", className)}>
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
        "grid size-11 min-h-11 min-w-11 place-items-center rounded-full transition-transform duration-150 ease-out active:scale-[0.96]",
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
    <header className="sticky top-0 z-20 flex h-14 items-center gap-1 border-b border-line bg-surface/95 px-2 backdrop-blur-md md:px-3">
      <BackButton onBack={onBack} />
      <h1 className="min-w-0 flex-1 truncate text-[0.95rem] font-semibold tracking-tight text-ink">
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
      <div className="grid size-14 place-items-center rounded-full bg-brand-soft text-navy">
        {icon}
      </div>
      <h2 className="mt-5 text-lg font-semibold tracking-tight text-ink">{title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const letter = name.trim().charAt(0).toUpperCase() || "F";
  return (
    <span
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-semibold text-surface",
        className,
      )}
    >
      {letter}
    </span>
  );
}

export function BrandMark({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const img = size === "lg" ? "size-10" : size === "sm" ? "size-7" : "size-8";
  const word = size === "lg" ? "text-xl" : size === "sm" ? "text-base" : "text-[1.05rem]";
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2", className)}>
      <img src="/falcon-logo.png" alt="" className={cn(img, "shrink-0 object-contain")} />
      <span className={cn(word, "truncate font-semibold tracking-[-0.03em] text-navy")}>Falcon</span>
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <span className={cn("skel", className)} aria-hidden="true" />;
}

export function ListingSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4"
      aria-busy="true"
      aria-label="Loading listings"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-card border border-line bg-surface">
          <Skeleton className="aspect-4/3 w-full rounded-none" />
          <div className="space-y-2 p-3.5">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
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
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-surface whitespace-nowrap transition-colors hover:bg-navy/92",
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
  "h-11 w-full rounded-control border border-line bg-surface px-3.5 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted/80 focus:border-navy focus:shadow-[0_0_0_3px_rgb(10_61_122_/_0.12)]";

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
