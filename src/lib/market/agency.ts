import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";

const application = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,15}$/),
  city: z.string().trim().min(2).max(80),
  experience: z.string().trim().min(10).max(1000),
  consent: z.literal(true),
});
const deal = z.object({
  title: z.string().trim().min(3).max(160),
  direction: z.enum(["buy", "sell"]),
  amount: z.number().int().positive().max(100000000),
});
type Application = Omit<z.infer<typeof application>, "consent"> & {
  user_id: string;
  status: string;
};
type Deal = z.infer<typeof deal> & { id: string; user_id: string; status: string };
function isAdmin(id: string) {
  return (
    id !== "dev-user" &&
    (process.env.FALCON_AGENCY_ADMIN_IDS ?? "")
      .split(",")
      .map((s) => s.trim())
      .includes(id)
  );
}
export const getAgency = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const id = context.userId;
    const admin = isAdmin(id);
    const [mine] = await sql<Application>`select * from agency_applications where user_id = ${id}`;
    const deals =
      await sql<Deal>`select * from agency_deals where user_id = ${id} order by created_at desc`;
    const applications = admin
      ? await sql<Application>`select * from agency_applications order by created_at desc`
      : [];
    const queue = admin ? await sql<Deal>`select * from agency_deals order by created_at desc` : [];
    return { mine: mine ?? null, deals, admin, applications, queue };
  });
export const applyAgency = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(application)
  .handler(async ({ context, data }) => {
    if (context.userId === "dev-user") throw new Error("Sign in with a real account to apply.");
    const sql = await getSql();
    const rows =
      await sql`insert into agency_applications (user_id,name,phone,city,experience) values (${context.userId},${data.name},${data.phone},${data.city},${data.experience})
    on conflict (user_id) do update set name=excluded.name,phone=excluded.phone,city=excluded.city,experience=excluded.experience,status='pending',reviewed_at=null
    where agency_applications.status='rejected' returning user_id`;
    if (!rows.length) throw new Error("An application already exists.");
  });
export const submitDeal = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(deal)
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const rows = await sql`insert into agency_deals (id,user_id,title,direction,amount)
    select ${crypto.randomUUID()},user_id,${data.title},${data.direction},${data.amount} from agency_applications where user_id=${context.userId} and status='approved' returning id`;
    if (!rows.length) throw new Error("Only approved partners can submit deals.");
  });
export const reviewAgency = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(
    z.object({ userId: z.string().min(1), status: z.enum(["approved", "rejected", "suspended"]) }),
  )
  .handler(async ({ context, data }) => {
    if (!isAdmin(context.userId)) throw new Error("Forbidden");
    const sql = await getSql();
    const rows =
      await sql`update agency_applications set status=${data.status},reviewed_at=now() where user_id=${data.userId} and ((status='pending' and ${data.status} in ('approved','rejected')) or (status='approved' and ${data.status}='suspended') or (status='suspended' and ${data.status}='approved')) returning user_id`;
    if (!rows.length) throw new Error("Invalid status transition");
  });
export const reviewDeal = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(z.object({ id: z.uuid(), status: z.enum(["accepted", "completed", "declined"]) }))
  .handler(async ({ context, data }) => {
    if (!isAdmin(context.userId)) throw new Error("Forbidden");
    const sql = await getSql();
    const rows =
      await sql`update agency_deals set status=${data.status} where id=${data.id} and ((status='submitted' and ${data.status} in ('accepted','declined')) or (status='accepted' and ${data.status} in ('completed','declined'))) and (${data.status}='declined' or exists(select 1 from agency_applications a where a.user_id=agency_deals.user_id and a.status='approved')) returning id`;
    if (!rows.length) throw new Error("Invalid status transition");
  });
