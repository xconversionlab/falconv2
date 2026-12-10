import { getSql, type Sql } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/verify.server";

export type UserRole = "customer" | "agency_partner" | "broker" | "admin";

export type UserProfileRow = {
  user_id: string;
  display_name: string;
  email: string;
  phone: string;
  city: string;
  area: string;
  language: "en" | "hi";
  role: UserRole;
  tier: string;
  verified: boolean;
  status: "active" | "suspended";
};

function parseCsvEnv(name: string): Set<string> {
  return new Set(
    (process.env[name] ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  );
}

/**
 * Env-based super-admin bootstrap: never true for the unauthenticated "dev-user"
 * fallback ID, preventing privilege escalation in unauthenticated environments.
 */
export function isEnvSuperAdmin(userId: string, email?: string | null): boolean {
  if (!userId || userId === "dev-user") return false;
  if (parseCsvEnv("FALCON_AGENCY_ADMIN_IDS").has(userId)) return true;
  if (email && parseCsvEnv("FALCON_ADMIN_EMAILS").has(email.toLowerCase())) return true;
  return false;
}

export async function ensureUserProfile(
  sql: Sql,
  userId: string,
  meta?: { name?: string | null; email?: string | null },
): Promise<UserProfileRow> {
  const [existing] = await sql<UserProfileRow>`
    select user_id, display_name, email, phone, city, area, language, role, tier, verified, status
    from user_profiles
    where user_id = ${userId}
  `;
  if (existing) {
    if (meta?.email && existing.email !== meta.email) {
      await sql`
        update user_profiles set email = ${meta.email}, updated_at = now() where user_id = ${userId}
      `;
      return { ...existing, email: meta.email };
    }
    return existing;
  }

  const displayName = meta?.name?.trim() || "Falcon Member";
  const email = meta?.email?.trim() || "";
  const initialRole: UserRole = isEnvSuperAdmin(userId, email) ? "admin" : "customer";
  const [inserted] = await sql<UserProfileRow>`
    insert into user_profiles (user_id, display_name, email, role)
    values (${userId}, ${displayName}, ${email}, ${initialRole})
    on conflict (user_id) do update set updated_at = now()
    returning user_id, display_name, email, phone, city, area, language, role, tier, verified, status
  `;
  return inserted;
}

export async function resolveAuthContext(userId: string, bearerToken?: string) {
  const sql = await getSql();
  const sessionUser = userId !== "dev-user" ? await getSessionUser(bearerToken).catch(() => null) : null;
  const profile = await ensureUserProfile(sql, userId, {
    email: sessionUser?.email ?? null,
  });

  if (profile.status === "suspended") {
    throw new Error("Account suspended. Contact platform administrator.");
  }

  const isAdmin =
    userId !== "dev-user" &&
    (profile.role === "admin" || isEnvSuperAdmin(userId, sessionUser?.email ?? profile.email));

  return { sql, userId, profile, isAdmin };
}

export async function requireAdminContext(userId: string, bearerToken?: string) {
  const ctx = await resolveAuthContext(userId, bearerToken);
  if (!ctx.isAdmin) {
    throw new Error("Forbidden");
  }
  return ctx;
}

export async function requireApprovedPartnerContext(userId: string, bearerToken?: string) {
  const ctx = await resolveAuthContext(userId, bearerToken);
  if (userId === "dev-user") {
    throw new Error("Sign in with a real account to use partner operations.");
  }
  const [app] = await ctx.sql<{
    user_id: string;
    name: string;
    city: string;
    status: string;
    tier: string;
    commission_rate: number;
  }>`
    select user_id, name, city, status, tier, commission_rate
    from agency_applications
    where user_id = ${userId}
  `;
  if (!app || app.status !== "approved") {
    throw new Error("Only approved Falcon Agency partners can perform this action.");
  }
  return { ...ctx, partner: app };
}

export async function getPlatformSettingsRow(sql: Sql) {
  const [row] = await sql<{
    commission_percent: number;
    featured_fee_inr: number;
    site_visit_deposit_inr: number;
    auto_approve_ads: boolean;
    maintenance_banner: string;
  }>`
    select commission_percent, featured_fee_inr, site_visit_deposit_inr, auto_approve_ads, maintenance_banner
    from platform_settings
    where id = 1
  `;
  return (
    row ?? {
      commission_percent: 6,
      featured_fee_inr: 299,
      site_visit_deposit_inr: 0,
      auto_approve_ads: false,
      maintenance_banner: "",
    }
  );
}
