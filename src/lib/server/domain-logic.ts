/**
 * Pure domain calculations and validation invariants shared by server handlers
 * and unit tests. Server callers MUST recompute these values server-side.
 */

export const CANONICAL_PLAN_PRICES = {
  "elite-buyer": { name: "Elite Buyer", price: 999, cadence: "per month", kind: "subscription" },
  "elite-seller": { name: "Elite Seller", price: 1499, cadence: "per month", kind: "subscription" },
  "business-pro": { name: "Business Pro Storefront", price: 4999, cadence: "per month", kind: "subscription" },
  "developer-pack": { name: "Real Estate Developer Pack", price: 9999, cadence: "per month", kind: "subscription" },
  "featured-boost": { name: "Featured Listing Boost (14 Days)", price: 299, cadence: "one-time", kind: "boost" },
} as const;

export type CanonicalPlanId = keyof typeof CANONICAL_PLAN_PRICES;

export function calculateAgencyCommission(amount: number, ratePercent: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const clampedRate = Math.max(1, Math.min(25, Math.round(ratePercent)));
  return Math.round((amount * clampedRate) / 100);
}

export function calculateAvailablePayoutBalance(
  deals: ReadonlyArray<{ status: string; commission_amount?: number; commissionAmount?: number }>,
  payouts: ReadonlyArray<{ status: string; amount: number }>,
): { earned: number; reservedOrPaid: number; available: number } {
  const earned = deals
    .filter((d) => d.status === "completed")
    .reduce((sum, d) => sum + Number(d.commission_amount ?? d.commissionAmount ?? 0), 0);
  const reservedOrPaid = payouts
    .filter((p) => p.status !== "rejected")
    .reduce((sum, p) => sum + Number(p.amount ?? 0), 0);
  return {
    earned,
    reservedOrPaid,
    available: Math.max(0, earned - reservedOrPaid),
  };
}

export function calculateCheckoutTotals(
  items: ReadonlyArray<{ planId: CanonicalPlanId; qty: number }>,
  featuredFeeInr: number,
): { subtotal: number; gst: number; total: number } {
  const validFeaturedFee = Math.max(49, Math.round(featuredFeeInr));
  const subtotal = items.reduce((sum, item) => {
    const qty = Math.max(1, Math.min(10, Math.floor(item.qty)));
    const unit =
      item.planId === "featured-boost"
        ? validFeaturedFee
        : CANONICAL_PLAN_PRICES[item.planId].price;
    return sum + unit * qty;
  }, 0);
  const gst = Math.round(subtotal * 0.18);
  return { subtotal, gst, total: subtotal + gst };
}

export function computeRenewalDateIso(from: Date = new Date(), days = 30): string {
  const d = new Date(from.getTime());
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isValidFutureVisitDate(dateStr: string, today: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const todayIso = today.toISOString().slice(0, 10);
  return dateStr >= todayIso;
}

export function isValidImageSrcList(images: unknown, maxCount = 4): images is string[] {
  if (!Array.isArray(images) || images.length > maxCount) return false;
  return images.every((img) => {
    if (typeof img !== "string") return false;
    if (img.startsWith("/photos/") || img.startsWith("/images/")) return img.length <= 200;
    if (img.startsWith("data:image/")) {
      return img.length <= 260_000 && /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(img);
    }
    return false;
  });
}

export function isAllowedAdminTransition(
  currentStatus: string,
  nextStatus: string,
  kind: "agency" | "deal" | "payout",
): boolean {
  if (kind === "agency") {
    return (
      (currentStatus === "pending" && (nextStatus === "approved" || nextStatus === "rejected")) ||
      (currentStatus === "approved" && nextStatus === "suspended") ||
      (currentStatus === "suspended" && nextStatus === "approved")
    );
  }
  if (kind === "deal") {
    return (
      (currentStatus === "submitted" && (nextStatus === "accepted" || nextStatus === "declined")) ||
      (currentStatus === "accepted" && (nextStatus === "completed" || nextStatus === "declined"))
    );
  }
  return currentStatus === "pending" && (nextStatus === "simulated-paid" || nextStatus === "rejected");
}
