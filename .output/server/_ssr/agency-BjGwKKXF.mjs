import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { Jt as literal, Ut as _enum, Xt as number, Zt as object, en as string, tn as uuid } from "../_libs/@better-auth/core+[...].mjs";
import { t as authMiddleware } from "./middleware-RvNsrDm6.mjs";
import { r as getSql } from "./db-DB1-CjMN.mjs";
// node_modules/.nitro/vite/services/ssr/assets/agency-BjGwKKXF.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var application = object({
	name: string().trim().min(2).max(80),
	phone: string().trim().regex(/^\+?[0-9]{10,15}$/),
	city: string().trim().min(2).max(80),
	experience: string().trim().min(10).max(1e3),
	consent: literal(true)
});
var deal = object({
	title: string().trim().min(3).max(160),
	direction: _enum(["buy", "sell"]),
	amount: number().int().positive().max(1e8)
});
function isAdmin(id) {
	return id !== "dev-user" && (process.env.FALCON_AGENCY_ADMIN_IDS ?? "").split(",").map((s) => s.trim()).includes(id);
}
var getAgency_createServerFn_handler = createServerRpc({
	id: "4612800fd24dca2b7df39f690d97064e7d8c1f1e3b9379bd5bc548d7f4c0352e",
	name: "getAgency",
	filename: "src/lib/market/agency.ts"
}, (opts) => getAgency.__executeServer(opts));
var getAgency = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAgency_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const id = context.userId;
	const admin = isAdmin(id);
	const [mine] = await sql`select * from agency_applications where user_id = ${id}`;
	const deals = await sql`select * from agency_deals where user_id = ${id} order by created_at desc`;
	const applications = admin ? await sql`select * from agency_applications order by created_at desc` : [];
	const queue = admin ? await sql`select * from agency_deals order by created_at desc` : [];
	return {
		mine: mine ?? null,
		deals,
		admin,
		applications,
		queue
	};
});
var applyAgency_createServerFn_handler = createServerRpc({
	id: "2687462de905e8b8f0415ee8cc7c69aaeee388e3c4c3c0bf8bd203f25b89267b",
	name: "applyAgency",
	filename: "src/lib/market/agency.ts"
}, (opts) => applyAgency.__executeServer(opts));
var applyAgency = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(application).handler(applyAgency_createServerFn_handler, async ({ context, data }) => {
	if (context.userId === "dev-user") throw new Error("Sign in with a real account to apply.");
	if (!(await (await getSql())`insert into agency_applications (user_id,name,phone,city,experience) values (${context.userId},${data.name},${data.phone},${data.city},${data.experience})
    on conflict (user_id) do update set name=excluded.name,phone=excluded.phone,city=excluded.city,experience=excluded.experience,status='pending',reviewed_at=null
    where agency_applications.status='rejected' returning user_id`).length) throw new Error("An application already exists.");
});
var submitDeal_createServerFn_handler = createServerRpc({
	id: "33c1160cfd6e8bd7da13c06037ffda5d0c17b32b58b77e4bf81cdf1b4abed5ab",
	name: "submitDeal",
	filename: "src/lib/market/agency.ts"
}, (opts) => submitDeal.__executeServer(opts));
var submitDeal = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(deal).handler(submitDeal_createServerFn_handler, async ({ context, data }) => {
	if (!(await (await getSql())`insert into agency_deals (id,user_id,title,direction,amount)
    select ${crypto.randomUUID()},user_id,${data.title},${data.direction},${data.amount} from agency_applications where user_id=${context.userId} and status='approved' returning id`).length) throw new Error("Only approved partners can submit deals.");
});
var reviewAgency_createServerFn_handler = createServerRpc({
	id: "19a9f078f650e3b24fb94f5b325e3c57e8801cf2d12f090ad6f4916931996870",
	name: "reviewAgency",
	filename: "src/lib/market/agency.ts"
}, (opts) => reviewAgency.__executeServer(opts));
var reviewAgency = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	userId: string().min(1),
	status: _enum([
		"approved",
		"rejected",
		"suspended"
	])
})).handler(reviewAgency_createServerFn_handler, async ({ context, data }) => {
	if (!isAdmin(context.userId)) throw new Error("Forbidden");
	if (!(await (await getSql())`update agency_applications set status=${data.status},reviewed_at=now() where user_id=${data.userId} and ((status='pending' and ${data.status} in ('approved','rejected')) or (status='approved' and ${data.status}='suspended') or (status='suspended' and ${data.status}='approved')) returning user_id`).length) throw new Error("Invalid status transition");
});
var reviewDeal_createServerFn_handler = createServerRpc({
	id: "392a22733d8b146864ba2d47eb431c4bab8176fba810c62745f38228ec4e20eb",
	name: "reviewDeal",
	filename: "src/lib/market/agency.ts"
}, (opts) => reviewDeal.__executeServer(opts));
var reviewDeal = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: uuid(),
	status: _enum([
		"accepted",
		"completed",
		"declined"
	])
})).handler(reviewDeal_createServerFn_handler, async ({ context, data }) => {
	if (!isAdmin(context.userId)) throw new Error("Forbidden");
	if (!(await (await getSql())`update agency_deals set status=${data.status} where id=${data.id} and ((status='submitted' and ${data.status} in ('accepted','declined')) or (status='accepted' and ${data.status} in ('completed','declined'))) and (${data.status}='declined' or exists(select 1 from agency_applications a where a.user_id=agency_deals.user_id and a.status='approved')) returning id`).length) throw new Error("Invalid status transition");
});
export { applyAgency_createServerFn_handler, getAgency_createServerFn_handler, reviewAgency_createServerFn_handler, reviewDeal_createServerFn_handler, submitDeal_createServerFn_handler };
