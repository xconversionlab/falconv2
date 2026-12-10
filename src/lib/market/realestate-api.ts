import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware, optionalAuthMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import { resolveAuthContext } from "@/lib/server/authz.server";
import { isValidFutureVisitDate, isValidImageSrcList } from "@/lib/server/domain-logic";
import type { Furnishing, LandSubtype, OwnershipType, Property, PropertyIntent, PropertyType, SiteVisit } from "@/lib/market/catalog";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type DbPropertyRow = {
  id: string;
  owner_user_id: string;
  title: string;
  type: PropertyType;
  land_subtype: LandSubtype | null;
  intent: PropertyIntent;
  price: number;
  area_sqft: number;
  bedrooms: number | null;
  bathrooms: number | null;
  furnishing: Furnishing;
  ownership_type: OwnershipType;
  city: string;
  locality: string;
  lat: number;
  lng: number;
  rera_id: string;
  verified: boolean;
  featured_until: string | null;
  broker_name: string;
  broker_phone: string;
  broker_agency: string;
  images_json: string;
  amenities_json: string;
  description: string;
  status: "available" | "reserved" | "closed";
  created_at: string;
};

function parseStringArray(json: string): string[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function toProperty(row: DbPropertyRow): Property {
  const featured =
    Boolean(row.featured_until) && new Date(row.featured_until as string).getTime() > Date.now();
  return {
    id: row.id,
    ownerUserId: row.owner_user_id,
    title: row.title,
    type: row.type,
    landSubtype: row.land_subtype,
    intent: row.intent,
    price: row.price,
    areaSqFt: row.area_sqft,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    furnishing: row.furnishing,
    ownershipType: row.ownership_type,
    city: row.city,
    locality: row.locality,
    lat: Number(row.lat),
    lng: Number(row.lng),
    reraId: row.rera_id,
    verified: row.verified,
    featured,
    featuredUntil: row.featured_until ?? undefined,
    brokerName: row.broker_name,
    brokerPhone: row.broker_phone,
    brokerAgency: row.broker_agency,
    images: parseStringArray(row.images_json),
    amenities: parseStringArray(row.amenities_json),
    description: row.description,
    createdAt: new Date(row.created_at).getTime() || Date.now(),
    status: row.status,
  };
}

export const listPropertiesServer = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const rows = await sql<DbPropertyRow>`
      select id::text as id, owner_user_id, title, type, land_subtype, intent, price, area_sqft,
             bedrooms, bathrooms, furnishing, ownership_type, city, locality, lat, lng, rera_id,
             verified, featured_until::text as featured_until, broker_name, broker_phone,
             broker_agency, images_json, amenities_json, description, status, created_at::text as created_at
      from properties
      order by (featured_until is not null and featured_until > now()) desc, created_at desc
      limit 100
    `;

    const savedRows = context.userId
      ? await sql<{ property_id: string }>`
          select property_id::text as property_id from saved_properties where user_id = ${context.userId}
        `
      : [];

    const visits = context.userId
      ? await sql<{
          id: string;
          property_id: string;
          property_title: string;
          broker_name: string;
          visitor_name: string;
          visitor_phone: string;
          visit_date: string;
          slot: string;
          mode: "in-person" | "video-walkthrough";
          status: "scheduled" | "completed" | "cancelled";
          created_at: string;
        }>`
          select v.id::text as id, v.property_id::text as property_id, p.title as property_title,
                 p.broker_name, v.visitor_name, v.visitor_phone, v.visit_date::text as visit_date,
                 v.slot, v.mode, v.status, v.created_at::text as created_at
          from property_site_visits v
          join properties p on p.id = v.property_id
          where v.visitor_user_id = ${context.userId} or p.owner_user_id = ${context.userId}
          order by v.visit_date asc, v.created_at desc
        `
      : [];

    return {
      properties: rows.map(toProperty),
      savedPropertyIds: savedRows.map((r) => r.property_id),
      visits: visits.map(
        (v): SiteVisit => ({
          id: v.id,
          propertyId: v.property_id,
          propertyTitle: v.property_title,
          brokerName: v.broker_name,
          visitorName: v.visitor_name,
          visitorPhone: v.visitor_phone,
          date: v.visit_date,
          slot: v.slot,
          mode: v.mode,
          status: v.status,
          createdAt: new Date(v.created_at).getTime() || Date.now(),
        }),
      ),
    };
  });

export const getPropertyDetailServer = createServerFn({ method: "GET" })
  .middleware([optionalAuthMiddleware])
  .validator(z.object({ id: z.string().min(1) }))
  .handler(async ({ context, data }) => {
    if (!UUID_RE.test(data.id)) return null;
    const sql = await getSql();
    const [row] = await sql<DbPropertyRow>`
      select id::text as id, owner_user_id, title, type, land_subtype, intent, price, area_sqft,
             bedrooms, bathrooms, furnishing, ownership_type, city, locality, lat, lng, rera_id,
             verified, featured_until::text as featured_until, broker_name, broker_phone,
             broker_agency, images_json, amenities_json, description, status, created_at::text as created_at
      from properties
      where id = ${data.id}
    `;
    if (!row) return null;

    const saved = context.userId
      ? (
          await sql`
            select 1 from saved_properties where user_id = ${context.userId} and property_id = ${data.id}
          `
        ).length > 0
      : false;

    const scheduledSlots = await sql<{ visit_date: string; slot: string }>`
      select visit_date::text as visit_date, slot
      from property_site_visits
      where property_id = ${data.id} and status = 'scheduled' and visit_date >= current_date
    `;

    return {
      property: toProperty(row),
      isOwner: context.userId === row.owner_user_id,
      saved,
      scheduledSlots,
    };
  });

const createPropertySchema = z.object({
  title: z.string().trim().min(5).max(140),
  type: z.enum(["residential", "commercial", "land"]),
  landSubtype: z.enum(["plot", "agricultural"]).nullable(),
  intent: z.enum(["buy", "sell", "rent", "lease"]),
  price: z.number().int().positive().max(2_000_000_000),
  areaSqFt: z.number().int().positive().max(50_000_000),
  bedrooms: z.number().int().min(0).max(20).nullable(),
  bathrooms: z.number().int().min(0).max(20).nullable(),
  furnishing: z.enum(["furnished", "semi-furnished", "unfurnished", "na"]),
  ownershipType: z.enum(["freehold", "leasehold", "power-of-attorney", "cooperative"]),
  city: z.string().trim().min(2).max(60),
  locality: z.string().trim().min(2).max(120),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  reraId: z.string().trim().max(40).default(""),
  contactName: z.string().trim().min(2).max(80),
  contactPhone: z.string().trim().regex(/^\+?[0-9\s-]{8,18}$/),
  contactAgency: z.string().trim().max(100).default(""),
  images: z.array(z.string()).min(1).max(4),
  amenities: z.array(z.string().trim().min(1).max(60)).max(12),
  description: z.string().trim().min(15).max(1500),
});

export const createPropertyServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(createPropertySchema)
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    if (!isValidImageSrcList(data.images, 4)) {
      throw new Error("Please upload up to 4 valid JPEG, PNG, or WebP property photos.");
    }
    if (data.type === "land" && !data.landSubtype) {
      throw new Error("Select whether the land parcel is a Plot or Agricultural Land.");
    }

    const id = crypto.randomUUID();
    await sql`
      insert into properties (
        id, owner_user_id, title, type, land_subtype, intent, price, area_sqft,
        bedrooms, bathrooms, furnishing, ownership_type, city, locality, lat, lng,
        rera_id, verified, broker_name, broker_phone, broker_agency,
        images_json, amenities_json, description, status
      ) values (
        ${id}, ${context.userId}, ${data.title}, ${data.type},
        ${data.type === "land" ? data.landSubtype : null},
        ${data.intent}, ${data.price}, ${data.areaSqFt},
        ${data.type === "residential" ? data.bedrooms : null},
        ${data.type === "land" ? null : data.bathrooms},
        ${data.type === "land" ? "na" : data.furnishing},
        ${data.ownershipType}, ${data.city}, ${data.locality}, ${data.lat}, ${data.lng},
        ${data.reraId}, false,
        ${data.contactName}, ${data.contactPhone}, ${data.contactAgency},
        ${JSON.stringify(data.images)}, ${JSON.stringify(data.amenities)}, ${data.description}, 'available'
      )
    `;
    return { id };
  });

export const toggleSavePropertyServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ propertyId: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const existing = await sql`
      select 1 from saved_properties where user_id = ${context.userId} and property_id = ${data.propertyId}
    `;
    if (existing.length) {
      await sql`
        delete from saved_properties where user_id = ${context.userId} and property_id = ${data.propertyId}
      `;
      return { saved: false };
    }
    await sql`
      insert into saved_properties (user_id, property_id) values (${context.userId}, ${data.propertyId})
      on conflict do nothing
    `;
    return { saved: true };
  });

export const bookSiteVisitServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      propertyId: z.string().uuid(),
      visitorName: z.string().trim().min(2).max(80),
      visitorPhone: z.string().trim().regex(/^\+?[0-9\s-]{8,18}$/),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      slot: z.enum(["10:00 AM", "11:30 AM", "02:30 PM", "05:00 PM"]),
      mode: z.enum(["in-person", "video-walkthrough"]),
    }),
  )
  .handler(async ({ context, data }) => {
    if (!isValidFutureVisitDate(data.date)) {
      throw new Error("Site visits must be scheduled for today or a future date.");
    }
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const [prop] = await sql<{ status: string }>`
      select status from properties where id = ${data.propertyId}
    `;
    if (!prop || prop.status !== "available") {
      throw new Error("This property is currently not available for visits.");
    }

    const conflicts = await sql`
      select 1 from property_site_visits
      where property_id = ${data.propertyId}
        and visit_date = ${data.date}::date
        and slot = ${data.slot}
        and status = 'scheduled'
    `;
    if (conflicts.length) {
      throw new Error("Selected time slot is already booked. Choose another slot or date.");
    }

    const id = crypto.randomUUID();
    await sql`
      insert into property_site_visits (
        id, property_id, visitor_user_id, visitor_name, visitor_phone, visit_date, slot, mode, status
      ) values (
        ${id}, ${data.propertyId}, ${context.userId}, ${data.visitorName}, ${data.visitorPhone},
        ${data.date}::date, ${data.slot}, ${data.mode}, 'scheduled'
      )
    `;
    return { id };
  });

export const updateSiteVisitStatusServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.string().uuid(), status: z.enum(["completed", "cancelled"]) }))
  .handler(async ({ context, data }) => {
    const { sql, isAdmin } = await resolveAuthContext(context.userId, context.bearerToken);
    const [visit] = await sql<{ visitor_user_id: string; owner_user_id: string; status: string }>`
      select v.visitor_user_id, p.owner_user_id, v.status
      from property_site_visits v
      join properties p on p.id = v.property_id
      where v.id = ${data.id}
    `;
    if (!visit) throw new Error("Site visit not found.");
    if (visit.status !== "scheduled") throw new Error("Site visit is already closed.");
    if (
      visit.visitor_user_id !== context.userId &&
      visit.owner_user_id !== context.userId &&
      !isAdmin
    ) {
      throw new Error("Forbidden");
    }
    if (
      data.status === "completed" &&
      visit.owner_user_id !== context.userId &&
      !isAdmin
    ) {
      throw new Error("Only the property lister or administrator can mark a visit completed.");
    }
    await sql`update property_site_visits set status = ${data.status} where id = ${data.id}`;
    return { ok: true };
  });

export const submitPropertyEnquiryServer = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      propertyId: z.string().uuid(),
      senderName: z.string().trim().min(2).max(80),
      senderPhone: z.string().trim().regex(/^\+?[0-9\s-]{8,18}$/),
      message: z.string().trim().min(8).max(800),
    }),
  )
  .handler(async ({ context, data }) => {
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const [prop] = await sql`select 1 from properties where id = ${data.propertyId}`;
    if (!prop) throw new Error("Property not found.");
    const id = crypto.randomUUID();
    await sql`
      insert into property_enquiries (id, property_id, sender_user_id, sender_name, sender_phone, message)
      values (${id}, ${data.propertyId}, ${context.userId}, ${data.senderName}, ${data.senderPhone}, ${data.message})
    `;
    return { id };
  });
