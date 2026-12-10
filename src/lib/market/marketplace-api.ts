import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware, optionalAuthMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import { getPlatformSettingsRow, resolveAuthContext } from "@/lib/server/authz.server";
import { isValidImageSrcList } from "@/lib/server/domain-logic";
import type { Condition, Kind, Listing, Thread } from "@/lib/market/catalog";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type DbListingRow = {
  id: string;
  seller_user_id: string;
  seller_name: string;
  title: string;
  description: string;
  price: number;
  kind: Kind;
  negotiable: boolean;
  category: string;
  condition: Condition | null;
  city: string;
  area: string;
  images_json: string;
  status: "active" | "sold" | "removed";
  views: number;
  featured_until: string | null;
  verified_by_agency: boolean;
  flagged: boolean;
  created_at: string;
};

function toListing(row: DbListingRow): Listing {
  let images: string[] = [];
  try {
    const parsed = JSON.parse(row.images_json);
    if (Array.isArray(parsed)) images = parsed.filter((x) => typeof x === "string");
  } catch {
    images = [];
  }
  const featured =
    Boolean(row.featured_until) && new Date(row.featured_until as string).getTime() > Date.now();
  return {
    id: row.id,
    title: row.title,
    price: row.price,
    kind: row.kind,
    negotiable: row.negotiable,
    category: row.category,
    condition: row.condition,
    description: row.description,
    city: row.city,
    area: row.area,
    images,
    sellerId: row.seller_user_id,
    sellerName: row.seller_name,
    createdAt: new Date(row.created_at).getTime() || Date.now(),
    status: row.status === "sold" ? "sold" : "active",
    views: row.views,
    featured,
    featuredUntil: row.featured_until ?? undefined,
    verifiedByAgency: row.verified_by_agency,
    flagged: row.flagged,
  };
}

export const getViewerContext = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const settings = await getPlatformSettingsRow(sql);

    if (!context.userId) {
      return {
        signedIn: false,
        userId: null as string | null,
        isAdmin: false,
        profile: null,
        settings: {
          commissionPercent: settings.commission_percent,
          featuredFeeInr: settings.featured_fee_inr,
          siteVisitDepositInr: settings.site_visit_deposit_inr,
          autoApproveAds: settings.auto_approve_ads,
          maintenanceBanner: settings.maintenance_banner,
        },
        unreadCount: 0,
        savedCount: 0,
        savedPropertyCount: 0,
        cartCount: 0,
      };
    }

    const { isAdmin, profile } = await resolveAuthContext(context.userId, context.bearerToken);

    const [savedRow] = await sql<{ c: number }>`
      select count(*) as c from marketplace_wishlist where user_id = ${context.userId}
    `;
    const [savedPropRow] = await sql<{ c: number }>`
      select count(*) as c from saved_properties where user_id = ${context.userId}
    `;
    const [cartRow] = await sql<{ c: number | null }>`
      select coalesce(sum(qty), 0)::int as c from premium_cart_items where user_id = ${context.userId}
    `;
    const [unreadRow] = await sql<{ c: number }>`
      select count(*) as c
      from marketplace_messages m
      join marketplace_threads t on t.id = m.thread_id
      where (t.buyer_user_id = ${context.userId} or t.seller_user_id = ${context.userId})
        and m.sender_user_id <> ${context.userId}
        and m.is_read = false
    `;

    return {
      signedIn: context.userId !== "dev-user",
      userId: context.userId,
      isAdmin,
      profile: {
        name: profile.display_name,
        email: profile.email,
        phone: profile.phone,
        city: profile.city,
        area: profile.area,
        language: profile.language,
        role: profile.role,
        tier: profile.tier,
        verified: profile.verified,
      },
      settings: {
        commissionPercent: settings.commission_percent,
        featuredFeeInr: settings.featured_fee_inr,
        siteVisitDepositInr: settings.site_visit_deposit_inr,
        autoApproveAds: settings.auto_approve_ads,
        maintenanceBanner: settings.maintenance_banner,
      },
      unreadCount: Number(unreadRow?.c ?? 0),
      savedCount: Number(savedRow?.c ?? 0),
      savedPropertyCount: Number(savedPropRow?.c ?? 0),
      cartCount: Number(cartRow?.c ?? 0),
    };
  });

export const listMarketplaceListings = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const rows = await sql<DbListingRow>`
      select id::text as id, seller_user_id, seller_name, title, description, price, kind, negotiable,
             category, condition, city, area, images_json, status, views,
             featured_until::text as featured_until, verified_by_agency, flagged, created_at::text as created_at
      from marketplace_listings
      where status <> 'removed' and flagged = false
      order by (featured_until is not null and featured_until > now()) desc, created_at desc
      limit 120
    `;

    const savedRows = context.userId
      ? await sql<{ listing_id: string }>`
          select listing_id::text as listing_id from marketplace_wishlist where user_id = ${context.userId}
        `
      : [];

    return {
      listings: rows.map(toListing),
      savedIds: savedRows.map((r) => r.listing_id),
    };
  });

export const listMyListings = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const rows = await sql<DbListingRow>`
      select id::text as id, seller_user_id, seller_name, title, description, price, kind, negotiable,
             category, condition, city, area, images_json, status, views,
             featured_until::text as featured_until, verified_by_agency, flagged, created_at::text as created_at
      from marketplace_listings
      where seller_user_id = ${context.userId} and status <> 'removed'
      order by created_at desc
    `;
    return rows.map(toListing);
  });

export const getListingDetail = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .validator(z.object({ id: z.string().min(1) }))
  .handler(async ({ context, data }) => {
    if (!UUID_RE.test(data.id)) return null;
    const sql = await getSql();
    const [row] = await sql<DbListingRow>`
      select id::text as id, seller_user_id, seller_name, title, description, price, kind, negotiable,
             category, condition, city, area, images_json, status, views,
             featured_until::text as featured_until, verified_by_agency, flagged, created_at::text as created_at
      from marketplace_listings
      where id = ${data.id} and status <> 'removed'
    `;
    if (!row) return null;

    await sql`update marketplace_listings set views = views + 1 where id = ${data.id}`;
    row.views += 1;

    const [sellerProfile] = await sql<{ display_name: string; phone: string; created_at: string }>`
      select display_name, phone, created_at::text as created_at
      from user_profiles where user_id = ${row.seller_user_id}
    `;
    const [sellerCount] = await sql<{ c: number }>`
      select count(*) as c from marketplace_listings
      where seller_user_id = ${row.seller_user_id} and status = 'active'
    `;

    const saved = context.userId
      ? (
          await sql`
            select 1 from marketplace_wishlist where user_id = ${context.userId} and listing_id = ${data.id}
          `
        ).length > 0
      : false;
    const reported = context.userId
      ? (
          await sql`
            select 1 from marketplace_reports where reporter_user_id = ${context.userId} and listing_id = ${data.id}
          `
        ).length > 0
      : false;

    const similarRows = await sql<DbListingRow>`
      select id::text as id, seller_user_id, seller_name, title, description, price, kind, negotiable,
             category, condition, city, area, images_json, status, views,
             featured_until::text as featured_until, verified_by_agency, flagged, created_at::text as created_at
      from marketplace_listings
      where category = ${row.category} and id <> ${data.id} and status = 'active' and flagged = false
      order by created_at desc
      limit 4
    `;

    return {
      listing: toListing(row),
      isOwner: context.userId === row.seller_user_id,
      saved,
      reported,
      seller: {
        id: row.seller_user_id,
        name: sellerProfile?.display_name || row.seller_name,
        phone: sellerProfile?.phone || "",
        since: (sellerProfile?.created_at || row.created_at).slice(0, 4),
        activeCount: Number(sellerCount?.c ?? 1),
      },
      similar: similarRows.map(toListing),
    };
  });

const listingInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(6).max(120),
  description: z.string().trim().min(12).max(1500),
  price: z.number().int().positive().max(100_000_000),
  kind: z.enum(["sale", "rent", "job"]),
  negotiable: z.boolean(),
  category: z.string().trim().min(2).max(40),
  condition: z.enum(["new", "like-new", "good", "fair"]).nullable(),
  city: z.string().trim().min(2).max(60),
  area: z.string().trim().min(2).max(80),
  images: z.array(z.string()).max(4),
});

export const saveListing = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(listingInputSchema)
  .handler(async ({ context, data }) => {
    const { sql, profile, isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);
    if (data.kind !== "job" && data.images.length === 0) {
      throw new Error("Upload at least one photo for your listing.");
    }
    if (!isValidImageSrcList(data.images, 4)) {
      throw new Error("Invalid or oversized image uploaded (max 4 JPEG/PNG/WebP images).");
    }

    const imagesJson = JSON.stringify(data.kind === "job" ? [] : data.images);
    if (data.id) {
      const [existing] = await sql<{ seller_user_id: string }>`
        select seller_user_id from marketplace_listings where id = ${data.id} and status <> 'removed'
      `;
      if (!existing) throw new Error("Listing not found.");
      if (existing.seller_user_id !== context.userId && !isAdmin) {
        throw new Error("You do not have permission to edit this listing.");
      }
      await sql`
        update marketplace_listings
        set title = ${data.title}, description = ${data.description}, price = ${data.price},
            kind = ${data.kind}, negotiable = ${data.negotiable}, category = ${data.category},
            condition = ${data.condition}, city = ${data.city}, area = ${data.area},
            images_json = ${imagesJson}, updated_at = now()
        where id = ${data.id}
      `;
      return { id: data.id };
    }

    const id = crypto.randomUUID();
    await sql`
      insert into marketplace_listings (
        id, seller_user_id, seller_name, title, description, price, kind, negotiable,
        category, condition, city, area, images_json
      ) values (
        ${id}, ${context.userId}, ${profile.display_name || "Falcon Seller"},
        ${data.title}, ${data.description}, ${data.price}, ${data.kind}, ${data.negotiable},
        ${data.category}, ${data.condition}, ${data.city}, ${data.area}, ${imagesJson}
      )
    `;
    return { id };
  });

export const setListingStatusServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().uuid(), action: z.enum(["active", "sold", "removed", "bump"]) }))
  .handler(async ({ context, data }) => {
    const { sql, isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);
    const [existing] = await sql<{ seller_user_id: string }>`
      select seller_user_id from marketplace_listings where id = ${data.id} and status <> 'removed'
    `;
    if (!existing) throw new Error("Listing not found.");
    if (existing.seller_user_id !== context.userId && !isAdmin) {
      throw new Error("Forbidden");
    }
    if (data.action === "bump") {
      await sql`update marketplace_listings set created_at = now(), updated_at = now() where id = ${data.id}`;
    } else {
      await sql`update marketplace_listings set status = ${data.action}, updated_at = now() where id = ${data.id}`;
    }
    return { ok: true };
  });

export const toggleWishlistServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ listingId: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const existing = await sql`
      select 1 from marketplace_wishlist where user_id = ${context.userId} and listing_id = ${data.listingId}
    `;
    if (existing.length) {
      await sql`
        delete from marketplace_wishlist where user_id = ${context.userId} and listing_id = ${data.listingId}
      `;
      return { saved: false };
    }
    await sql`
      insert into marketplace_wishlist (user_id, listing_id) values (${context.userId}, ${data.listingId})
      on conflict do nothing
    `;
    return { saved: true };
  });

export const reportListingServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ listingId: z.string().uuid(), reason: z.string().trim().max(200).optional() }))
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    await sql`
      insert into marketplace_reports (id, listing_id, reporter_user_id, reason)
      values (${crypto.randomUUID()}, ${data.listingId}, ${context.userId}, ${data.reason || "Reported by user"})
      on conflict (listing_id, reporter_user_id) do nothing
    `;
    return { ok: true };
  });

export const listThreadsServer = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const threads = await sql<{
      id: string;
      listing_id: string;
      buyer_user_id: string;
      seller_user_id: string;
      buyer_name: string;
      seller_name: string;
      listing_title: string;
    }>`
      select t.id::text as id, t.listing_id::text as listing_id, t.buyer_user_id, t.seller_user_id,
             t.buyer_name, t.seller_name, l.title as listing_title
      from marketplace_threads t
      join marketplace_listings l on l.id = t.listing_id
      where t.buyer_user_id = ${context.userId} or t.seller_user_id = ${context.userId}
      order by t.created_at desc
    `;

    const out: Array<Thread & { listingTitle: string }> = [];
    for (const t of threads) {
      const msgs = await sql<{
        id: string;
        sender_user_id: string;
        body: string;
        is_read: boolean;
        created_at: string;
      }>`
        select id::text as id, sender_user_id, body, is_read, created_at::text as created_at
        from marketplace_messages
        where thread_id = ${t.id}
        order by created_at asc
      `;
      const isBuyer = t.buyer_user_id === context.userId;
      out.push({
        id: t.id,
        listingId: t.listing_id,
        sellerId: t.seller_user_id,
        peerName: isBuyer ? t.seller_name : t.buyer_name,
        listingTitle: t.listing_title,
        unread: msgs.filter((m) => m.sender_user_id !== context.userId && !m.is_read).length,
        messages: msgs.map((m) => ({
          id: m.id,
          from: m.sender_user_id === context.userId ? "me" : "them",
          text: m.body,
          at: new Date(m.created_at).getTime() || Date.now(),
        })),
      });
    }
    return out;
  });

export const ensureThreadServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ listingId: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    const { sql, profile } = await resolveAuthContext(context.userId, context.bearerToken);
    const [listing] = await sql<{ seller_user_id: string; seller_name: string }>`
      select seller_user_id, seller_name from marketplace_listings where id = ${data.listingId} and status <> 'removed'
    `;
    if (!listing) throw new Error("Listing not found.");
    if (listing.seller_user_id === context.userId) {
      throw new Error("You cannot open a buyer chat on your own listing.");
    }

    const [existing] = await sql<{ id: string }>`
      select id::text as id from marketplace_threads
      where listing_id = ${data.listingId} and buyer_user_id = ${context.userId}
    `;
    if (existing) return { id: existing.id };

    const id = crypto.randomUUID();
    await sql`
      insert into marketplace_threads (
        id, listing_id, buyer_user_id, seller_user_id, buyer_name, seller_name
      ) values (
        ${id}, ${data.listingId}, ${context.userId}, ${listing.seller_user_id},
        ${profile.display_name || "Buyer"}, ${listing.seller_name || "Seller"}
      )
    `;
    return { id };
  });

export const getThreadDetailServer = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().min(1) }))
  .handler(async ({ context, data }) => {
    if (!UUID_RE.test(data.id)) return null;
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const [thread] = await sql<{
      id: string;
      listing_id: string;
      buyer_user_id: string;
      seller_user_id: string;
      buyer_name: string;
      seller_name: string;
    }>`
      select id::text as id, listing_id::text as listing_id, buyer_user_id, seller_user_id, buyer_name, seller_name
      from marketplace_threads
      where id = ${data.id}
    `;
    if (!thread) return null;
    if (thread.buyer_user_id !== context.userId && thread.seller_user_id !== context.userId) {
      throw new Error("Forbidden");
    }

    await sql`
      update marketplace_messages set is_read = true
      where thread_id = ${data.id} and sender_user_id <> ${context.userId} and is_read = false
    `;

    const [listingRow] = await sql<DbListingRow>`
      select id::text as id, seller_user_id, seller_name, title, description, price, kind, negotiable,
             category, condition, city, area, images_json, status, views,
             featured_until::text as featured_until, verified_by_agency, flagged, created_at::text as created_at
      from marketplace_listings where id = ${thread.listing_id}
    `;
    const msgs = await sql<{
      id: string;
      sender_user_id: string;
      body: string;
      created_at: string;
    }>`
      select id::text as id, sender_user_id, body, created_at::text as created_at
      from marketplace_messages
      where thread_id = ${data.id}
      order by created_at asc
    `;

    const isBuyer = thread.buyer_user_id === context.userId;
    return {
      thread: {
        id: thread.id,
        listingId: thread.listing_id,
        sellerId: thread.seller_user_id,
        peerName: isBuyer ? thread.seller_name : thread.buyer_name,
        unread: 0,
        messages: msgs.map((m) => ({
          id: m.id,
          from: m.sender_user_id === context.userId ? ("me" as const) : ("them" as const),
          text: m.body,
          at: new Date(m.created_at).getTime() || Date.now(),
        })),
      },
      listing: listingRow ? toListing(listingRow) : null,
      isSeller: thread.seller_user_id === context.userId,
    };
  });

export const sendThreadMessageServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ threadId: z.string().uuid(), body: z.string().trim().min(1).max(1000) }))
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const [thread] = await sql<{ buyer_user_id: string; seller_user_id: string }>`
      select buyer_user_id, seller_user_id from marketplace_threads where id = ${data.threadId}
    `;
    if (!thread) throw new Error("Thread not found.");
    if (thread.buyer_user_id !== context.userId && thread.seller_user_id !== context.userId) {
      throw new Error("Forbidden");
    }
    const id = crypto.randomUUID();
    await sql`
      insert into marketplace_messages (id, thread_id, sender_user_id, body, is_read)
      values (${id}, ${data.threadId}, ${context.userId}, ${data.body}, false)
    `;
    return { id };
  });

export const updateProfileServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      name: z.string().trim().min(2).max(60),
      phone: z.string().trim().max(20),
      city: z.string().trim().min(2).max(60),
      area: z.string().trim().max(80),
      language: z.enum(["en", "hi"]).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    await sql`
      update user_profiles
      set display_name = ${data.name},
          phone = ${data.phone},
          city = ${data.city},
          area = ${data.area},
          language = coalesce(${data.language ?? null}, language),
          updated_at = now()
      where user_id = ${context.userId}
    `;
    return { ok: true };
  });

export const saveLanguageServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ language: z.enum(["en", "hi"]) }))
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    await sql`
      update user_profiles set language = ${data.language}, updated_at = now() where user_id = ${context.userId}
    `;
    return { ok: true };
  });
