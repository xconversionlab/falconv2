import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware, optionalAuthMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import { getPlatformSettingsRow, resolveAuthContext } from "@/lib/server/authz.server";
import {
  CANONICAL_PLAN_PRICES,
  calculateCheckoutTotals,
  computeRenewalDateIso,
  type CanonicalPlanId,
} from "@/lib/server/domain-logic";
import type { ActiveSubscription, CartItem, Order } from "@/lib/market/catalog";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const getPremiumStateServer = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const settings = await getPlatformSettingsRow(sql);

    if (!context.userId) {
      return {
        signedIn: false,
        featuredFeeInr: settings.featured_fee_inr,
        cart: [] as CartItem[],
        orders: [] as Order[],
        subscriptions: [] as ActiveSubscription[],
        ownTargets: [] as Array<{ id: string; label: string; kind: "Marketplace" | "Real Estate"; featured: boolean }>,
      };
    }

    const { isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);

    const cartRows = await sql<{
      id: string;
      plan_id: CanonicalPlanId;
      target_id: string | null;
      qty: number;
    }>`
      select id::text as id, plan_id, target_id, qty
      from premium_cart_items
      where user_id = ${context.userId}
      order by created_at asc
    `;

    const cart: CartItem[] = [];
    for (const row of cartRows) {
      const plan = CANONICAL_PLAN_PRICES[row.plan_id];
      if (!plan) continue;
      let targetLabel = "";
      if (row.target_id && UUID_RE.test(row.target_id)) {
        const [listing] = await sql<{ title: string }>`
          select title from marketplace_listings where id = ${row.target_id}
        `;
        const [prop] = !listing
          ? await sql<{ title: string }>`select title from properties where id = ${row.target_id}`
          : [undefined];
        targetLabel = listing?.title ?? prop?.title ?? "";
      }
      cart.push({
        id: row.id,
        planId: row.plan_id,
        title: targetLabel ? `${plan.name} · ${targetLabel}` : plan.name,
        unitPrice: row.plan_id === "featured-boost" ? settings.featured_fee_inr : plan.price,
        qty: row.qty,
        targetListingId: row.target_id ?? undefined,
      });
    }

    const orderRows = await sql<{
      id: string;
      items_json: string;
      subtotal: number;
      gst: number;
      total: number;
      payment_method: Order["paymentMethod"];
      status: "simulated-paid";
      created_at: string;
    }>`
      select id, items_json, subtotal, gst, total, payment_method, status, created_at::text as created_at
      from premium_orders
      where user_id = ${context.userId}
      order by created_at desc
      limit 30
    `;

    const subRows = await sql<{
      id: string;
      plan_id: CanonicalPlanId;
      plan_name: string;
      price: number;
      cadence: string;
      status: "active" | "cancelled" | "expired";
      renews_on: string;
    }>`
      select id::text as id, plan_id, plan_name, price, cadence, status, renews_on::text as renews_on
      from premium_subscriptions
      where user_id = ${context.userId}
      order by created_at desc
    `;

    const listingTargets = isAdmin
      ? await sql<{ id: string; title: string; city: string; is_feat: boolean }>`
          select id::text as id, title, city, (featured_until is not null and featured_until > now()) as is_feat
          from marketplace_listings where status = 'active' order by created_at desc limit 20
        `
      : await sql<{ id: string; title: string; city: string; is_feat: boolean }>`
          select id::text as id, title, city, (featured_until is not null and featured_until > now()) as is_feat
          from marketplace_listings where seller_user_id = ${context.userId} and status = 'active' order by created_at desc
        `;

    const propTargets = isAdmin
      ? await sql<{ id: string; title: string; city: string; is_feat: boolean }>`
          select id::text as id, title, city, (featured_until is not null and featured_until > now()) as is_feat
          from properties where status = 'available' order by created_at desc limit 20
        `
      : await sql<{ id: string; title: string; city: string; is_feat: boolean }>`
          select id::text as id, title, city, (featured_until is not null and featured_until > now()) as is_feat
          from properties where owner_user_id = ${context.userId} and status = 'available' order by created_at desc
        `;

    return {
      signedIn: true,
      featuredFeeInr: settings.featured_fee_inr,
      cart,
      orders: orderRows.map(
        (o): Order => ({
          id: o.id,
          items: JSON.parse(o.items_json) as CartItem[],
          subtotal: o.subtotal,
          gst: o.gst,
          total: o.total,
          paymentMethod: o.payment_method,
          status: "simulated-paid",
          createdAt: new Date(o.created_at).getTime() || Date.now(),
        }),
      ),
      subscriptions: subRows.map(
        (s): ActiveSubscription => ({
          id: s.id,
          planId: s.plan_id,
          name: s.plan_name,
          price: s.price,
          cadence: s.cadence,
          status: s.status === "active" ? "active" : "cancelled",
          renewsOn: s.renews_on,
          subscriberName: "",
        }),
      ),
      ownTargets: [
        ...listingTargets.map((l) => ({
          id: l.id,
          label: `${l.title} · ${l.city}`,
          kind: "Marketplace" as const,
          featured: Boolean(l.is_feat),
        })),
        ...propTargets.map((p) => ({
          id: p.id,
          label: `${p.title} · ${p.city}`,
          kind: "Real Estate" as const,
          featured: Boolean(p.is_feat),
        })),
      ],
    };
  });

export const addToPremiumCartServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      planId: z.enum(["elite-buyer", "elite-seller", "business-pro", "developer-pack", "featured-boost"]),
      targetListingId: z.string().uuid().optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql, isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);

    if (data.planId !== "featured-boost") {
      const activeSub = await sql`
        select 1 from premium_subscriptions
        where user_id = ${context.userId} and plan_id = ${data.planId} and status = 'active'
      `;
      if (activeSub.length) {
        throw new Error("You already have an active subscription for this plan.");
      }
      const inCart = await sql`
        select 1 from premium_cart_items where user_id = ${context.userId} and plan_id = ${data.planId}
      `;
      if (inCart.length) {
        throw new Error("This membership plan is already in your cart.");
      }
    } else {
      if (!data.targetListingId) {
        throw new Error("Select a listing or property to boost.");
      }
      const [listing] = await sql<{ seller_user_id: string; is_feat: boolean }>`
        select seller_user_id, (featured_until is not null and featured_until > now()) as is_feat
        from marketplace_listings where id = ${data.targetListingId} and status = 'active'
      `;
      const [prop] = !listing
        ? await sql<{ owner_user_id: string; is_feat: boolean }>`
            select owner_user_id, (featured_until is not null and featured_until > now()) as is_feat
            from properties where id = ${data.targetListingId} and status = 'available'
          `
        : [undefined];

      if (!listing && !prop) {
        throw new Error("Target listing or property is not active.");
      }
      const ownerId = listing ? listing.seller_user_id : prop!.owner_user_id;
      const isAlreadyFeatured = listing ? listing.is_feat : prop!.is_feat;

      if (ownerId !== context.userId && !isAdmin) {
        throw new Error("You can only boost your own active listings or properties.");
      }
      if (isAlreadyFeatured) {
        throw new Error("This listing is already featured.");
      }
      const dupBoost = await sql`
        select 1 from premium_cart_items
        where user_id = ${context.userId} and plan_id = 'featured-boost' and target_id = ${data.targetListingId}
      `;
      if (dupBoost.length) {
        throw new Error("Featured boost for this listing is already in your cart.");
      }
    }

    const id = crypto.randomUUID();
    await sql`
      insert into premium_cart_items (id, user_id, plan_id, target_id, qty)
      values (${id}, ${context.userId}, ${data.planId}, ${data.targetListingId ?? null}, 1)
    `;
    return { id };
  });

export const updatePremiumCartQtyServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().uuid(), qty: z.number().int().min(0).max(10) }))
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    if (data.qty <= 0) {
      await sql`delete from premium_cart_items where id = ${data.id} and user_id = ${context.userId}`;
      return { ok: true };
    }
    const [item] = await sql<{ plan_id: CanonicalPlanId }>`
      select plan_id from premium_cart_items where id = ${data.id} and user_id = ${context.userId}
    `;
    if (!item) throw new Error("Cart item not found.");
    const clampedQty = item.plan_id === "featured-boost" ? 1 : data.qty;
    await sql`
      update premium_cart_items set qty = ${clampedQty} where id = ${data.id} and user_id = ${context.userId}
    `;
    return { ok: true };
  });

export const simulatePremiumCheckoutServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ paymentMethod: z.enum(["Simulated UPI", "Simulated Card", "Agency Credit"]) }))
  .handler(async ({ context, data }) => {
    const { sql, isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);
    const settings = await getPlatformSettingsRow(sql);

    const cartRows = await sql<{
      id: string;
      plan_id: CanonicalPlanId;
      target_id: string | null;
      qty: number;
    }>`
      select id::text as id, plan_id, target_id, qty
      from premium_cart_items
      where user_id = ${context.userId}
    `;
    if (!cartRows.length) throw new Error("Your cart is empty.");

    const orderItems: CartItem[] = [];
    for (const row of cartRows) {
      const plan = CANONICAL_PLAN_PRICES[row.plan_id];
      if (!plan) throw new Error("Invalid cart item.");
      if (row.plan_id !== "featured-boost") {
        const dupSub = await sql`
          select 1 from premium_subscriptions
          where user_id = ${context.userId} and plan_id = ${row.plan_id} and status = 'active'
        `;
        if (dupSub.length) {
          throw new Error(`Duplicate active subscription blocked for ${plan.name}.`);
        }
      } else if (row.target_id) {
        const [listing] = await sql<{ seller_user_id: string }>`
          select seller_user_id from marketplace_listings where id = ${row.target_id}
        `;
        const [prop] = !listing
          ? await sql<{ owner_user_id: string }>`select owner_user_id from properties where id = ${row.target_id}`
          : [undefined];
        const ownerId = listing ? listing.seller_user_id : prop?.owner_user_id;
        if (!ownerId || (ownerId !== context.userId && !isAdmin)) {
          throw new Error("Unauthorized boost target.");
        }
      }
      orderItems.push({
        id: row.id,
        planId: row.plan_id,
        title: plan.name,
        unitPrice: row.plan_id === "featured-boost" ? settings.featured_fee_inr : plan.price,
        qty: row.qty,
        targetListingId: row.target_id ?? undefined,
      });
    }

    const { subtotal, gst, total } = calculateCheckoutTotals(
      cartRows.map((c) => ({ planId: c.plan_id, qty: c.qty })),
      settings.featured_fee_inr,
    );

    if (process.env.DATABASE_URL || process.env.FALCON_ALLOW_LOCAL_SIMULATION !== "true") {
      throw new Error("Payment checkout is not enabled. No payment or entitlement has been created.");
    }
    const orderId = `SIM-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
    await sql`
      insert into premium_orders (id, user_id, items_json, subtotal, gst, total, payment_method, status)
      values (${orderId}, ${context.userId}, ${JSON.stringify(orderItems)}, ${subtotal}, ${gst}, ${total}, ${data.paymentMethod}, 'simulated-paid')
    `;

    for (const row of cartRows) {
      if (row.plan_id === "featured-boost" && row.target_id) {
        await sql`
          update marketplace_listings
          set featured_until = now() + interval '14 days', updated_at = now()
          where id = ${row.target_id}
        `;
        await sql`
          update properties
          set featured_until = now() + interval '14 days'
          where id = ${row.target_id}
        `;
      } else {
        const plan = CANONICAL_PLAN_PRICES[row.plan_id];
        const renewsOn = computeRenewalDateIso(new Date(), 30 * row.qty);
        await sql`
          insert into premium_subscriptions (id, user_id, plan_id, plan_name, price, cadence, status, renews_on)
          values (${crypto.randomUUID()}, ${context.userId}, ${row.plan_id}, ${plan.name}, ${plan.price}, ${plan.cadence}, 'active', ${renewsOn}::date)
        `;
        const nextTier =
          row.plan_id === "elite-buyer"
            ? "Elite Buyer"
            : row.plan_id === "elite-seller"
              ? "Elite Seller"
              : row.plan_id === "business-pro"
                ? "Business Pro"
                : "Developer Pack";
        await sql`update user_profiles set tier = ${nextTier}, updated_at = now() where user_id = ${context.userId}`;
      }
    }

    await sql`delete from premium_cart_items where user_id = ${context.userId}`;

    return {
      order: {
        id: orderId,
        items: orderItems,
        subtotal,
        gst,
        total,
        paymentMethod: data.paymentMethod,
        status: "simulated-paid" as const,
        createdAt: Date.now(),
      },
    };
  });

export const cancelSubscriptionServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    const { sql, isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);
    const [sub] = await sql<{ user_id: string }>`
      select user_id from premium_subscriptions where id = ${data.id}
    `;
    if (!sub) throw new Error("Subscription not found.");
    if (sub.user_id !== context.userId && !isAdmin) throw new Error("Forbidden");
    await sql`update premium_subscriptions set status = 'cancelled' where id = ${data.id}`;
    return { ok: true };
  });
