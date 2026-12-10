import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";

export const claimOwner = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(z.object({ token: z.string().trim().min(32).max(128) }))
  .handler(async ({ context, data }) => {
    const { timingSafeEqual, createHash } = await import("node:crypto");
    const expected = process.env.FALCON_OWNER_INVITE_HASH;
    if (!process.env.DATABASE_URL || !expected || context.userId === "dev-user") throw new Error("Owner onboarding unavailable.");
    const actual = createHash("sha256").update(data.token).digest("hex");
    if (expected.length !== actual.length || !timingSafeEqual(Buffer.from(expected), Buffer.from(actual))) throw new Error("Invalid invitation.");
    const { resolveAuthContext } = await import("@/lib/server/authz.server");
    const { sql } = await resolveAuthContext(context.userId, context.bearerToken);
    const rows = await sql`
      with claimed as (
        insert into falcon_owner_claim(singleton,user_id) values (1,${context.userId})
        on conflict (singleton) do nothing returning user_id
      )
      update user_profiles set role='admin', updated_at=now()
      where user_id in (select user_id from claimed) returning user_id
    `;
    if (!rows.length) throw new Error("The owner invitation has already been used.");
    return { ok: true };
  });
