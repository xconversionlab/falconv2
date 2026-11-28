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

export function PriceTag({ listing, className }: { listing: Pick<Listing, "price" | "kind">; className?: string }) {
  return <span className={cn("tabular-nums font-extrabold tracking-tight", className)}>{formatPrice(listing)}</span>;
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
        "grid size-11 place-items-center rounded-full transition-transform duration-150 ease-out active:scale-[0.96]",
        light ? "bg-surface text-ink shadow-sheet" : "text-ink",
      )}
    >
      <ChevronLeft className="size-6" strokeWidth={2} />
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
    <header className="sticky top-0 z-20 flex h-14 items-center gap-1 border-b border-line bg-paper/95 px-1 backdrop-blur-md">
      <BackButton onBack={onBack} />
      <h1 className="min-w-0 flex-1 truncate text-base font-extrabold tracking-tight">{title}</h1>
      {right ? <div className="pr-1">{right}</div> : null}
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
    <div className="mx-auto flex max-w-xs flex-col items-center px-6 py-16 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-brand-soft text-navy shadow-[inset_0_0_0_1px_rgb(0_184_208_/_0.15)]">{icon}</div>
      <h2 className="mt-5 text-lg font-extrabold tracking-tight">{title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function Avatar({ name }: { name: string }) {
  const letter = name.trim().charAt(0).toUpperCase() || "F";
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-extrabold text-surface shadow-sm">
      {letter}
    </span>
  );
}

export const press =
  "transition-transform duration-150 ease-out active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50";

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
        "inline-flex h-12 items-center justify-center gap-2 rounded-control bg-navy px-4 text-base font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]",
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
        "inline-flex h-12 items-center justify-center gap-2 rounded-control border border-line bg-surface px-4 text-base font-bold text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-extrabold text-ink">{label}</span>
      {children}
    </label>
  );
}

export const fieldClass =
  "h-12 w-full rounded-control border border-line bg-surface px-3.5 text-base font-semibold text-ink outline-none transition-[border-color,box-shadow] placeholder:font-medium placeholder:text-muted focus:border-navy focus:shadow-[0_0_0_3px_rgb(8_72_152_/_0.12)]";

export function TextLink({
  to,
  children,
  className,
}: {
  to: "/" | "/sell" | "/saved" | "/ads" | "/chats" | "/account" | "/search";
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        press,
        "inline-flex h-12 items-center justify-center rounded-control bg-navy px-5 text-base font-extrabold text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]",
        className,
      )}
    >
      {children}
    </Link>
  );
}
