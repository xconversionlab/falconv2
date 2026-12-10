import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateAgencyCommission,
  calculateAvailablePayoutBalance,
  calculateCheckoutTotals,
  computeRenewalDateIso,
  isAllowedAdminTransition,
  isValidFutureVisitDate,
  isValidImageSrcList,
} from "./domain-logic.ts";

test("calculateAgencyCommission enforces integer percentage bounds and rounds accurately", () => {
  assert.equal(calculateAgencyCommission(50000, 6), 3000);
  assert.equal(calculateAgencyCommission(0, 6), 0);
  assert.equal(calculateAgencyCommission(-1000, 6), 0);
  assert.equal(calculateAgencyCommission(10000, 99), 2500);
  assert.equal(calculateAgencyCommission(10000, 0), 100);
});

test("calculateAvailablePayoutBalance deducts pending/paid payouts and ignores rejected ones", () => {
  const deals = [
    { status: "completed", commission_amount: 6000 },
    { status: "completed", commission_amount: 4000 },
    { status: "accepted", commission_amount: 5000 },
    { status: "submitted", commission_amount: 3000 },
  ];
  const payouts = [
    { status: "simulated-paid", amount: 3000 },
    { status: "pending", amount: 2500 },
    { status: "rejected", amount: 8000 },
  ];
  const bal = calculateAvailablePayoutBalance(deals, payouts);
  assert.equal(bal.earned, 10000);
  assert.equal(bal.reservedOrPaid, 5500);
  assert.equal(bal.available, 4500);
});

test("calculateCheckoutTotals computes canonical server totals and GST ignoring client values", () => {
  const totals = calculateCheckoutTotals(
    [
      { planId: "elite-buyer", qty: 1 },
      { planId: "featured-boost", qty: 2 },
    ],
    299,
  );
  // 999 + 299*2 = 1597 subtotal; 18% GST = 287; total = 1884
  assert.equal(totals.subtotal, 1597);
  assert.equal(totals.gst, 287);
  assert.equal(totals.total, 1884);
});

test("computeRenewalDateIso advances dynamically by days", () => {
  const base = new Date("2026-06-01T10:00:00Z");
  assert.equal(computeRenewalDateIso(base, 30), "2026-07-01");
});

test("isValidFutureVisitDate accepts today and future YYYY-MM-DD dates and rejects past", () => {
  const today = new Date("2026-06-15T12:00:00Z");
  assert.equal(isValidFutureVisitDate("2026-06-15", today), true);
  assert.equal(isValidFutureVisitDate("2026-06-20", today), true);
  assert.equal(isValidFutureVisitDate("2026-06-14", today), false);
  assert.equal(isValidFutureVisitDate("invalid-date", today), false);
});

test("isValidImageSrcList validates safe photos and rejects unsafe payloads", () => {
  assert.equal(isValidImageSrcList(["/photos/phone.jpg", "data:image/png;base64,iVBORw0KGgo="]), true);
  assert.equal(isValidImageSrcList(["data:image/svg+xml;base64,PHN2Zz4="]), false);
  assert.equal(isValidImageSrcList(["javascript:alert(1)"]), false);
  assert.equal(isValidImageSrcList(["/photos/1.jpg", "/photos/2.jpg", "/photos/3.jpg", "/photos/4.jpg", "/photos/5.jpg"], 4), false);
});

test("isAllowedAdminTransition prevents invalid workflow state jumps", () => {
  assert.equal(isAllowedAdminTransition("pending", "approved", "agency"), true);
  assert.equal(isAllowedAdminTransition("rejected", "approved", "agency"), false);
  assert.equal(isAllowedAdminTransition("submitted", "completed", "deal"), false);
  assert.equal(isAllowedAdminTransition("accepted", "completed", "deal"), true);
  assert.equal(isAllowedAdminTransition("pending", "simulated-paid", "payout"), true);
  assert.equal(isAllowedAdminTransition("simulated-paid", "rejected", "payout"), false);
});
