import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { getPlatformSettingsRow, requireAdminContext } from "@/lib/server/authz.server";
import { isAllowedAdminTransition } from "@/lib/server/domain-logic";

export const getAdminDashboardServer = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { sql, userId } = await requireAdminContext(context.userId, context.bearerToken);
    const settings = await getPlatformSettingsRow(sql);

    const users = await sql<{
      user_id: string;
      display_name: string;
      email: string;
      city: string;
      role: "customer" | "agency_partner" | "broker" | "admin";
      tier: string;
      verified: boolean;
      status: "active" | "suspended";
      created_at: string;
    }>`
      select user_id, display_name, email, city, role, tier, verified, status, created_at::text as created_at
      from user_profiles
      order by created_at desc
      limit 100
    `;

    const agencies = await sql<{
      user_id: string;
      name: string;
      phone: string;
      city: string;
      experience: string;
      status: string;
      tier: string;
      commission_rate: number;
      created_at: string;
    }>`
      select user_id, name, phone, city, experience, status, tier, commission_rate, created_at::text as created_at
      from agency_applications
      order by created_at desc
    `;

    const deals = await sql<{
      id: string;
      user_id: string;
      partner_name: string;
      title: string;
      direction: "buy" | "sell";
      amount: number;
      commission_rate: number;
      commission_amount: number;
      status: "submitted" | "accepted" | "completed" | "declined";
      created_at: string;
    }>`
      select d.id::text as id, d.user_id, a.name as partner_name, d.title, d.direction,
             d.amount, d.commission_rate, d.commission_amount, d.status, d.created_at::text as created_at
      from agency_deals d
      join agency_applications a on a.user_id = d.user_id
      order by d.created_at desc
    `;

    const payouts = await sql<{
      id: string;
      partner_user_id: string;
      partner_name: string;
      amount: number;
      upi_or_bank: string;
      status: "pending" | "simulated-paid" | "rejected";
      created_at: string;
    }>`
      select id::text as id, partner_user_id, partner_name, amount, upi_or_bank, status, created_at::text as created_at
      from agency_payouts
      order by created_at desc
    `;

    const properties = await sql<{
      id: string;
      title: string;
      type: string;
      intent: string;
      price: number;
      city: string;
      locality: string;
      rera_id: string;
      verified: boolean;
      featured_until: string | null;
      status: "available" | "reserved" | "closed";
    }>`
      select id::text as id, title, type, intent, price, city, locality, rera_id,
             verified, featured_until::text as featured_until, status
      from properties
      order by created_at desc
      limit 100
    `;

    const listings = await sql<{
      id: string;
      title: string;
      price: number;
      city: string;
      category: string;
      status: string;
      featured_until: string | null;
      verified_by_agency: boolean;
      flagged: boolean;
      created_at: string;
    }>`
      select id::text as id, title, price, city, category, status,
             featured_until::text as featured_until, verified_by_agency, flagged, created_at::text as created_at
      from marketplace_listings
      where status <> 'removed'
      order by created_at desc
      limit 120
    `;

    const orders = await sql<{
      id: string;
      user_id: string;
      items_json: string;
      total: number;
      payment_method: string;
      created_at: string;
    }>`
      select id, user_id, items_json, total, payment_method, created_at::text as created_at
      from premium_orders
      order by created_at desc
      limit 50
    `;

    const subscriptions = await sql<{
      id: string;
      user_id: string;
      subscriber_name: string;
      plan_name: string;
      price: number;
      cadence: string;
      status: "active" | "cancelled" | "expired";
      renews_on: string;
    }>`
      select s.id::text as id, s.user_id, coalesce(u.display_name, s.user_id) as subscriber_name,
             s.plan_name, s.price, s.cadence, s.status, s.renews_on::text as renews_on
      from premium_subscriptions s
      left join user_profiles u on u.user_id = s.user_id
      order by s.created_at desc
      limit 50
    `;

    const [visitCountRow] = await sql<{ c: number }>`
      select count(*) as c from property_site_visits where status = 'scheduled'
    `;

    return {
      currentAdminId: userId,
      settings: {
        commissionPercent: settings.commission_percent,
        featuredFeeInr: settings.featured_fee_inr,
        siteVisitDepositInr: settings.site_visit_deposit_inr,
        autoApproveAds: settings.auto_approve_ads,
        maintenanceBanner: settings.maintenance_banner,
      },
      scheduledVisitCount: Number(visitCountRow?.c ?? 0),
      users,
      agencies,
      deals,
      payouts,
      properties: properties.map((p) => ({
        ...p,
        featured: Boolean(p.featured_until) && new Date(p.featured_until as string).getTime() > Date.now(),
      })),
      listings: listings.map((l) => ({
        ...l,
        featured: Boolean(l.featured_until) && new Date(l.featured_until as string).getTime() > Date.now(),
        createdAt: new Date(l.created_at).getTime() || Date.now(),
      })),
      orders: orders.map((o) => ({
        ...o,
        items: JSON.parse(o.items_json) as Array<{ title: string; qty: number }>,
      })),
      subscriptions,
    };
  });

export const adminUpdateUserServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      targetUserId: z.string().min(1),
      status: z.enum(["active", "suspended"]).optional(),
      tier: z.enum(["Standard", "Elite Buyer", "Elite Seller", "Business Pro", "Developer Pack"]).optional(),
      role: z.enum(["customer", "agency_partner", "broker", "admin"]).optional(),
      verified: z.boolean().optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql, userId } = await requireAdminContext(context.userId, context.bearerToken);
    if (data.targetUserId === userId && (data.status === "suspended" || (data.role && data.role !== "admin"))) {
      throw new Error("Administrators cannot suspend or demote themselves.");
    }
    await sql`
      update user_profiles
      set status = coalesce(${data.status ?? null}, status),
          tier = coalesce(${data.tier ?? null}, tier),
          role = coalesce(${data.role ?? null}, role),
          verified = coalesce(${data.verified ?? null}, verified),
          updated_at = now()
      where user_id = ${data.targetUserId}
    `;
    return { ok: true };
  });

export const adminReviewAgencyServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      targetUserId: z.string().min(1),
      status: z.enum(["approved", "rejected", "suspended"]),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql, userId } = await requireAdminContext(context.userId, context.bearerToken);
    if (data.targetUserId === userId) {
      throw new Error("Self-approval of partner status is prohibited.");
    }
    const [app] = await sql<{ status: string }>`
      select status from agency_applications where user_id = ${data.targetUserId}
    `;
    if (!app || !isAllowedAdminTransition(app.status, data.status, "agency")) {
      throw new Error("Invalid agency status transition.");
    }
    await sql`
      update agency_applications
      set status = ${data.status}, reviewed_at = now()
      where user_id = ${data.targetUserId}
    `;
    if (data.status === "approved") {
      await sql`
        update user_profiles set role = 'agency_partner', verified = true, updated_at = now()
        where user_id = ${data.targetUserId} and role = 'customer'
      `;
    }
    return { ok: true };
  });

export const adminUpdateAgencyRateServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      targetUserId: z.string().min(1),
      commissionRate: z.number().int().min(1).max(25),
      tier: z.enum(["Associate", "Certified Inspector", "City Lead"]).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql } = await requireAdminContext(context.userId, context.bearerToken);
    await sql`
      update agency_applications
      set commission_rate = ${data.commissionRate},
          tier = coalesce(${data.tier ?? null}, tier)
      where user_id = ${data.targetUserId}
    `;
    return { ok: true };
  });

export const adminReviewDealServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().uuid(), status: z.enum(["accepted", "completed", "declined"]) }))
  .handler(async ({ context, data }) => {
    const { sql, userId } = await requireAdminContext(context.userId, context.bearerToken);
    const [deal] = await sql<{ status: string; user_id: string }>`
      select status, user_id from agency_deals where id = ${data.id}
    `;
    if (!deal || !isAllowedAdminTransition(deal.status, data.status, "deal")) {
      throw new Error("Invalid deal status transition.");
    }
    if (deal.user_id === userId) {
      throw new Error("Self-approval of own agency deals is prohibited.");
    }
    if (data.status !== "declined") {
      const [partner] = await sql<{ status: string }>`
        select status from agency_applications where user_id = ${deal.user_id}
      `;
      if (!partner || partner.status !== "approved") {
        throw new Error("Partner is no longer approved.");
      }
    }
    await sql`
      update agency_deals
      set status = ${data.status}, reviewed_by = ${userId}, reviewed_at = now()
      where id = ${data.id}
    `;
    return { ok: true };
  });

export const adminReviewPayoutServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().uuid(), status: z.enum(["simulated-paid", "rejected"]) }))
  .handler(async ({ context, data }) => {
    const { sql, userId } = await requireAdminContext(context.userId, context.bearerToken);
    const [pay] = await sql<{ status: string; partner_user_id: string }>`
      select status, partner_user_id from agency_payouts where id = ${data.id}
    `;
    if (!pay || !isAllowedAdminTransition(pay.status, data.status, "payout")) {
      throw new Error("Invalid payout status transition.");
    }
    if (pay.partner_user_id === userId) {
      throw new Error("Self-approval of payout requests is prohibited.");
    }
    await sql`
      update agency_payouts
      set status = ${data.status}, reviewed_by = ${userId}, reviewed_at = now()
      where id = ${data.id}
    `;
    return { ok: true };
  });

export const adminModeratePropertyServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.string().uuid(),
      verified: z.boolean().optional(),
      featured: z.boolean().optional(),
      status: z.enum(["available", "reserved", "closed"]).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql } = await requireAdminContext(context.userId, context.bearerToken);
    if (data.verified !== undefined) {
      await sql`update properties set verified = ${data.verified} where id = ${data.id}`;
    }
    if (data.featured !== undefined) {
      if (data.featured) {
        await sql`update properties set featured_until = now() + interval '14 days' where id = ${data.id}`;
      } else {
        await sql`update properties set featured_until = null where id = ${data.id}`;
      }
    }
    if (data.status !== undefined) {
      await sql`update properties set status = ${data.status} where id = ${data.id}`;
    }
    return { ok: true };
  });

export const adminModerateListingServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.string().uuid(),
      verifiedByAgency: z.boolean().optional(),
      featured: z.boolean().optional(),
      flagged: z.boolean().optional(),
      remove: z.boolean().optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql } = await requireAdminContext(context.userId, context.bearerToken);
    if (data.remove) {
      await sql`update marketplace_listings set status = 'removed', updated_at = now() where id = ${data.id}`;
      return { ok: true };
    }
    if (data.verifiedByAgency !== undefined) {
      await sql`update marketplace_listings set verified_by_agency = ${data.verifiedByAgency}, updated_at = now() where id = ${data.id}`;
    }
    if (data.featured !== undefined) {
      if (data.featured) {
        await sql`update marketplace_listings set featured_until = now() + interval '14 days', updated_at = now() where id = ${data.id}`;
      } else {
        await sql`update marketplace_listings set featured_until = null, updated_at = now() where id = ${data.id}`;
      }
    }
    if (data.flagged !== undefined) {
      await sql`update marketplace_listings set flagged = ${data.flagged}, updated_at = now() where id = ${data.id}`;
    }
    return { ok: true };
  });

export const adminUpdatePlatformSettingsServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      commissionPercent: z.number().int().min(1).max(25),
      featuredFeeInr: z.number().int().min(49).max(50_000),
      siteVisitDepositInr: z.number().int().min(0).max(50_000),
      autoApproveAds: z.boolean().optional(),
      maintenanceBanner: z.string().trim().max(240),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql, userId } = await requireAdminContext(context.userId, context.bearerToken);
    await sql`
      update platform_settings
      set commission_percent = ${data.commissionPercent},
          featured_fee_inr = ${data.featuredFeeInr},
          site_visit_deposit_inr = ${data.siteVisitDepositInr},
          auto_approve_ads = coalesce(${data.autoApproveAds ?? null}, auto_approve_ads),
          maintenance_banner = ${data.maintenanceBanner},
          updated_by = ${userId},
          updated_at = now()
      where id = 1
    `;
    return { ok: true };
  });
