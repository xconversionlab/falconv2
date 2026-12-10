# Falcon partner pilot
The agency is an application and transaction-opportunity workflow, not a financial
account or authorization to bind Falcon to a transaction.

Deployment prerequisites:
- Set DATABASE_URL to a persistent PostgreSQL database; run npm run db:migrate.
- Configure BETTER_AUTH_URL to the public HTTPS origin, BETTER_AUTH_SECRET to a
  strong random secret, and VITE_AUTH_ENABLED=true. Email/password accounts use
  the existing Better Auth schema. Configure email verification/recovery before a public launch.
- FALCON_AGENCY_ADMIN_IDS: comma-separated authenticated internal user IDs,
  obtainable from the user table after staff registration. Never expose this
  variable as VITE_*. No client role or applicant can grant approval.
- The marketplace itself remains a device-local prototype. Agency records are
  separate from listings until a shared inventory and transaction system exists.

Pilot workflow: application -> staff approval/rejection -> approved partner
submits buy/sell opportunity -> staff acceptance -> completion or decline.
Suspension prevents accepting or completing active opportunities. No automated
commission, payout, payment collection, or public verified badge is enabled.

Before commercial launch, agree partner contract, eligibility/verification,
inspection and ownership checks, prohibited products, pricing and commissions,
refund/dispute handling, tax and payout processes. Do not advertise guaranteed
income or approval. Packages, elite plans, cart and billing await approved pricing
and checkout; language translations are pending.
