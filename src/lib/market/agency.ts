import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware, optionalAuthMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import {
  getPlatformSettingsRow,
  requireApprovedPartnerContext,
  resolveAuthContext,
} from "@/lib/server/authz.server";
import {
  calculateAgencyCommission,
  calculateAvailablePayoutBalance,
} from "@/lib/server/domain-logic";

const applicationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{8,18}$/),
  city: z.string().trim().min(2).max(80),
  experience: z.string().trim().min(10).max(1000),
  consent: z.literal(true),
});

const dealSchema = z.object({
  title: z.string().trim().min(3).max(160),
  direction: z.enum(["buy", "sell"]),
  amount: z.number().int().positive().max(100_000_000),
});

const leadSchema = z.object({
  sellerName: z.string().trim().min(2).max(80),
  itemTitle: z.string().trim().min(3).max(160),
  category: z.string().trim().min(2).max(40),
  city: z.string().trim().min(2).max(80),
  askingPrice: z.number().int().positive().max(100_000_000),
  estimatedResale: z.number().int().positive().max(100_000_000).optional(),
  inspectionNotes: z.string().trim().max(500).optional(),
});

const leadStageSchema = z.object({
  id: z.string().uuid(),
  stage: z.enum(["sourced", "inspected", "valued", "acquired", "listed"]),
});

const inventorySchema = z.object({
  title: z.string().trim().min(3).max(160),
  category: z.string().trim().min(2).max(40),
  city: z.string().trim().min(2).max(80),
  acquiredCost: z.number().int().positive().max(100_000_000),
  listPrice: z.number().int().positive().max(100_000_000),
  grade: z.enum(["A+", "A", "B"]),
});

const inventoryStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["in-stock", "reserved", "sold"]),
});

const payoutSchema = z.object({
  amount: z.number().int().positive().max(10_000_000),
  upiOrBank: z.string().trim().min(4).max(120),
  idempotencyKey: z.string().trim().min(8).max(80),
});

export type ServerAgencyApplication = {
  user_id: string;
  name: string;
  phone: string;
  city: string;
  experience: string;
  status: "pending" | "approved" | "rejected" | "suspended";
  tier: string;
  commission_rate: number;
  created_at: string;
};

export type ServerAgencyDeal = {
  id: string;
  user_id: string;
  title: string;
  direction: "buy" | "sell";
  amount: number;
  commission_rate: number;
  commission_amount: number;
  status: "submitted" | "accepted" | "completed" | "declined";
  created_at: string;
};

export type ServerAgencyLead = {
  id: string;
  partner_user_id: string;
  seller_name: string;
  item_title: string;
  category: string;
  city: string;
  asking_price: number;
  estimated_resale: number;
  stage: "sourced" | "inspected" | "valued" | "acquired" | "listed";
  inspection_notes: string;
  created_at: string;
};

export type ServerAgencyInventory = {
  id: string;
  partner_user_id: string;
  title: string;
  category: string;
  city: string;
  acquired_cost: number;
  list_price: number;
  grade: "A+" | "A" | "B";
  status: "in-stock" | "reserved" | "sold";
  created_at: string;
};

export type ServerAgencyPayout = {
  id: string;
  partner_user_id: string;
  partner_name: string;
  amount: number;
  upi_or_bank: string;
  status: "pending" | "simulated-paid" | "rejected";
  created_at: string;
};

export const getAgencyState = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const settings = await getPlatformSettingsRow(sql);

    if (!context.userId || context.userId === "dev-user") {
      return {
        signedIn: false,
        isAdmin: false,
        defaultCommissionRate: settings.commission_percent,
        mine: null as ServerAgencyApplication | null,
        deals: [] as ServerAgencyDeal[],
        leads: [] as ServerAgencyLead[],
        inventory: [] as ServerAgencyInventory[],
        payouts: [] as ServerAgencyPayout[],
        balance: { earned: 0, reservedOrPaid: 0, available: 0 },
      };
    }

    const { isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);
    const id = context.userId;

    const [mine] = await sql<ServerAgencyApplication>`
      select user_id, name, phone, city, experience, status, tier, commission_rate, created_at::text as created_at
      from agency_applications
      where user_id = ${id}
    `;
    const deals = await sql<ServerAgencyDeal>`
      select id::text as id, user_id, title, direction, amount, commission_rate, commission_amount, status, created_at::text as created_at
      from agency_deals
      where user_id = ${id}
      order by created_at desc
    `;
    const leads = await sql<ServerAgencyLead>`
      select id::text as id, partner_user_id, seller_name, item_title, category, city, asking_price, estimated_resale, stage, inspection_notes, created_at::text as created_at
      from agency_leads
      where partner_user_id = ${id}
      order by created_at desc
    `;
    const inventory = await sql<ServerAgencyInventory>`
      select id::text as id, partner_user_id, title, category, city, acquired_cost, list_price, grade, status, created_at::text as created_at
      from agency_inventory
      where partner_user_id = ${id}
      order by created_at desc
    `;
    const payouts = await sql<ServerAgencyPayout>`
      select id::text as id, partner_user_id, partner_name, amount, upi_or_bank, status, created_at::text as created_at
      from agency_payouts
      where partner_user_id = ${id}
      order by created_at desc
    `;

    const balance = calculateAvailablePayoutBalance(deals, payouts);

    return {
      signedIn: true,
      isAdmin,
      defaultCommissionRate: settings.commission_percent,
      mine: mine ?? null,
      deals,
      leads,
      inventory,
      payouts,
      balance,
    };
  });

export const applyAgency = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(applicationSchema)
  .handler(async ({ context, data }) => {
    if (context.userId === "dev-user") {
      throw new Error("Sign in with a real account to apply.");
    }
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const settings = await getPlatformSettingsRow(sql);
    const normalizedPhone = data.phone.replace(/\s+/g, "");
    const rows = await sql`
      insert into agency_applications (user_id, name, phone, city, experience, tier, commission_rate)
      values (${context.userId}, ${data.name}, ${normalizedPhone}, ${data.city}, ${data.experience}, 'Associate', ${settings.commission_percent})
      on conflict (user_id) do update
        set name = excluded.name,
            phone = excluded.phone,
            city = excluded.city,
            experience = excluded.experience,
            status = 'pending',
            reviewed_at = null
        where agency_applications.status = 'rejected'
      returning user_id
    `;
    if (!rows.length) {
      throw new Error("An application already exists for your account.");
    }
    return { ok: true };
  });

export const addAgencyLead = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(leadSchema)
  .handler(async ({ context, data }) => {
    const { sql, partner } = await requireApprovedPartnerContext(
      context.userId,
      context.bearerToken,
    );
    const estResale = data.estimatedResale ?? Math.round(data.askingPrice * 1.15);
    const id = crypto.randomUUID();
    await sql`
      insert into agency_leads (
        id, partner_user_id, seller_name, item_title, category, city, asking_price, estimated_resale, stage, inspection_notes
      ) values (
        ${id}, ${partner.user_id}, ${data.sellerName}, ${data.itemTitle}, ${data.category}, ${data.city},
        ${data.askingPrice}, ${estResale}, 'sourced', ${data.inspectionNotes || "Initial inspection scheduled."}
      )
    `;
    return { id };
  });

export const updateAgencyLeadStage = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(leadStageSchema)
  .handler(async ({ context, data }) => {
    const { sql, partner } = await requireApprovedPartnerContext(
      context.userId,
      context.bearerToken,
    );
    const rows = await sql`
      update agency_leads
      set stage = ${data.stage}, updated_at = now()
      where id = ${data.id} and partner_user_id = ${partner.user_id}
      returning id
    `;
    if (!rows.length) throw new Error("Lead not found.");
    return { ok: true };
  });

export const addAgencyInventory = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(inventorySchema)
  .handler(async ({ context, data }) => {
    const { sql, partner } = await requireApprovedPartnerContext(
      context.userId,
      context.bearerToken,
    );
    const id = crypto.randomUUID();
    await sql`
      insert into agency_inventory (
        id, partner_user_id, title, category, city, acquired_cost, list_price, grade, status
      ) values (
        ${id}, ${partner.user_id}, ${data.title}, ${data.category}, ${data.city},
        ${data.acquiredCost}, ${data.listPrice}, ${data.grade}, 'in-stock'
      )
    `;
    return { id };
  });

export const updateAgencyInventoryStatus = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(inventoryStatusSchema)
  .handler(async ({ context, data }) => {
    const { sql, partner } = await requireApprovedPartnerContext(
      context.userId,
      context.bearerToken,
    );
    const rows = await sql`
      update agency_inventory
      set status = ${data.status}
      where id = ${data.id} and partner_user_id = ${partner.user_id}
      returning id
    `;
    if (!rows.length) throw new Error("Inventory item not found.");
    return { ok: true };
  });

export const submitDeal = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(dealSchema)
  .handler(async ({ context, data }) => {
    const { sql, partner } = await requireApprovedPartnerContext(
      context.userId,
      context.bearerToken,
    );
    const settings = await getPlatformSettingsRow(sql);
    const rate = partner.commission_rate || settings.commission_percent;
    const commissionAmount = calculateAgencyCommission(data.amount, rate);
    const id = crypto.randomUUID();
    await sql`
      insert into agency_deals (id, user_id, title, direction, amount, commission_rate, commission_amount, status)
      values (${id}, ${partner.user_id}, ${data.title}, ${data.direction}, ${data.amount}, ${rate}, ${commissionAmount}, 'submitted')
    `;
    return { id, commissionAmount, commissionRate: rate };
  });

export const requestAgencyPayout = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(payoutSchema)
  .handler(async ({ context, data }) => {
    const { sql, partner } = await requireApprovedPartnerContext(
      context.userId,
      context.bearerToken,
    );

    if (process.env.DATABASE_URL || process.env.FALCON_ALLOW_LOCAL_SIMULATION !== "true") {
      throw new Error("Payouts are not enabled. No payout request has been created.");
    }
    const existing = await sql<{ id: string }>`
      select id::text as id from agency_payouts where idempotency_key = ${data.idempotencyKey}
    `;
    if (existing.length) {
      throw new Error("Duplicate payout request detected.");
    }

    const deals = await sql<{ status: string; commission_amount: number }>`
      select status, commission_amount from agency_deals where user_id = ${partner.user_id}
    `;
    const payouts = await sql<{ status: string; amount: number }>`
      select status, amount from agency_payouts where partner_user_id = ${partner.user_id}
    `;
    const { available } = calculateAvailablePayoutBalance(deals, payouts);

    if (data.amount > available) {
      throw new Error("Requested amount exceeds available commission balance.");
    }

    const id = crypto.randomUUID();
    await sql`
      insert into agency_payouts (
        id, partner_user_id, partner_name, amount, upi_or_bank, status, idempotency_key
      ) values (
        ${id}, ${partner.user_id}, ${partner.name}, ${data.amount}, ${`${data.upiOrBank} (Simulated)`}, 'pending', ${data.idempotencyKey}
      )
    `;
    return { id, availableAfter: available - data.amount };
  });
