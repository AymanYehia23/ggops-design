# GGOps Roadmap — Delivery Source of Truth

> **Status:** Active
> **Canonical for:** delivery order, completion state, release gates, and actionable checkboxes
> **Related:** [Plans index](README.md) · [Product Specification](Product_Specification.md) · [Flutter POS Implementation Plan](Flutter_POS_Implementation_Plan.md) · [Supabase Database Guide](Supabase_Database_Guide.md)

Work top to bottom unless a dependency note explicitly allows parallel work. Detailed behavior and architecture live in the linked canonical specifications; this file records only the deliverable and its current state.

When an item finishes, change its checkbox and append `✅ DONE — YYYY-MM-DD — commit <hash>`. If a change is not in Git, name the verifiable artifact instead.

## Current state — 2026-07-11

- [x] **DB-00 — Core backend migration definitions**: the repository contains 14 versioned migrations covering extensions, multi-tenant schema, JWT/RLS foundations, core session/checkout/shift RPCs, audit writes, Realtime publication, Storage policies, and role/PIN hardening. ✅ DONE — repository state verified 2026-07-11
- [x] **WEB-00 — Marketing landing implementation**: all P01–P15 milestones are implemented. ✅ DONE — final phase commit `e559380`; see [Landing Page Plan](Landing_Page_Plan.md#completed-milestones)
- [x] **DOC-00 — Planning consolidation**: canonical product, design, Flutter, backend, offline, booking, reporting/export, landing, and roadmap ownership established. ✅ DONE — 2026-07-11 — working tree pending commit

The items above do **not** mean the backend product is launch-ready. Remote isolation verification, signup provisioning, ledger write hardening, offline support, subscriptions, the Flutter application, and launch operations remain below.

## 0. Backend and policy gates — do first

- [ ] **DB-01 — Run the base-v1 backend verification gate** with two companies/organizations: query and Realtime isolation, sensitive-column protection, permissions, concurrent invoice numbers, ledger/audit behavior, and core RPC totals. → [Supabase base-v1 gate](Supabase_Database_Guide.md#base-v1-gate)
- [ ] **DB-02 — Verify Storage provisioning** in the target environment: `org-logos` and private `payout-receipts` buckets exist and their organization-isolation policies pass. → [Storage](Supabase_Database_Guide.md#62-storage-logos-receipts-and-exports)
- [ ] **DB-03 — Configure and test short access tokens** (maximum one hour for the current plan), then verify membership removal takes effect after refresh/expiry. → [JWT tenancy](Supabase_Database_Guide.md#41-get-the-tenant-id-into-the-jwt-the-auth-hook)
- [ ] **DB-04 — Build the trusted signup backend**: create auth user → company → first organization → seeded owner/manager/cashier roles and permission keys (including `shift.close`) → owner membership; make partial failure recoverable. → [Flutter registration contract](Flutter_POS_Implementation_Plan.md#registration)
- [ ] **DB-05 — Seed and validate business templates** for PlayStation café, PC gaming, simulator, VR, billiards, mixed, and custom. Keep one billing model per station type. → [Product configuration](Product_Specification.md#one-billing-model-per-station-type)
- [ ] **POL-01 — Approve pre-launch data policy**: export availability, proposed seven-day archive retention, cancellation access end, proposed 30-day export grace, deletion/anonymization, and required legal review. → [Reporting & Data Export decision status](Reporting_and_Data_Export.md#decision-status)
- [ ] **POL-02 — Approve commercial/tax defaults**: country pricing, 14-day Growth trial and card requirement, fallback to Starter, annual discount, VAT rate, and tax-inclusive price meaning. Update Product Specification and live landing constants together. → [Open product decisions](Product_Specification.md#open-decision-register)

## 1. Flutter application — primary build

- [ ] **APP-01 — Foundation**: scaffold Flutter with Riverpod, Freezed, GoRouter, Supabase, localization, theme, tests, and feature-first modules. Reference `arcade_cashier` patterns only. → [APP-FND](Flutter_POS_Implementation_Plan.md#app-fnd-project-foundation)
- [ ] **APP-02 — Domain and repositories**: explicit-column DTOs/models, current organization, memberships/permissions, catalog, shifts, sessions, orders, invoices, customers, RPC commands, Realtime projections, and currency formatting. → [APP-DOM](Flutter_POS_Implementation_Plan.md#app-dom-domain-and-data-layer)
- [ ] **APP-03 — Billing display parity**: hourly/fixed/per-use display strategies match authoritative `checkout_session` fixtures, including pauses, rate changes, uses, discount, tax, and rounding. → [Billing presentation strategies](Flutter_POS_Implementation_Plan.md#billing-presentation-strategies)
- [ ] **APP-04 — Cashier flow**: station grid, open shift, start/active session, orders, checkout/split payments, provisional state, PDF/thermal invoice, close shift, and Z-report. → [Cashier POS](Flutter_POS_Implementation_Plan.md#cashier-pos)
- [ ] **APP-05 — Management**: products/bundles, stations/types/rates, cashiers, customers, permitted organization settings, invoices/audit, payouts, printers, and device settings. → [Management](Flutter_POS_Implementation_Plan.md#management)
- [ ] **APP-06 — Core reports**: daily sales, shift/Z, payment method, VAT, and exception reports with database-owned formulas and drill-down. → [Core reports](Reporting_and_Data_Export.md#22-core-v1-reports-all-plans)
- [ ] **APP-07 — Arabic/English documents and accessibility**: RTL/LTR UI, VAT invoices, thermal layout, Z-report, keyboard/focus behavior, text scaling, contrast, and reduced motion. → [Brand & Design System](Brand_and_Design_System.md)

## 2. Offline POS — parallel with Flutter cashier work

- [ ] **OFF-01 — Finalize the server replay contract**: idempotency per RPC, trustworthy new-versus-replay authorization, event/receive timestamps, device sequence persistence, subscription replay rules, provisional references, heartbeats, and settings columns. → [Server contract](Flutter_Offline_POS_Sync.md#server-contract)
- [ ] **OFF-02 — Add the forward offline migration** for approved replay fields/RPC parameters, `device_heartbeats`, provisional invoice references, sequence records, subscription guards, and `server_time()`. Never edit the existing migrations. → [Supabase offline-v1 phase](Supabase_Database_Guide.md#offline-v1-phase)
- [ ] **OFF-03 — Build Drift mirrors and the transactional outbox**; make the POS UI read only the local projection. → [Local store](Flutter_Offline_POS_Sync.md#local-store)
- [ ] **OFF-04 — Build dispatcher and reconciliation**: online write-through, per-device FIFO replay, token refresh, clock correction, authoritative totals/numbers, retry classes, dependency-aware dead letters, and conflict review. → [Replay protocol](Flutter_Offline_POS_Sync.md#the-one-write-path)
- [ ] **OFF-05 — Build receipts, heartbeats, and locks**: provisional receipt output, stale-device display, sequence-gap visibility, 72-hour offline budget, subscription grace, and backward-clock lock. These are required v1 controls unless an explicit product scope change lands here. → [Threat model](Flutter_Offline_POS_Sync.md#threat-model)
- [ ] **OFF-06 — Pass offline chaos drills**: kill connectivity mid-session, checkout and restart offline, run two devices against one station, destroy/recover a queue scenario, cross subscription expiry, reconnect, and reconcile totals/numbers/flags. → [Offline acceptance](Flutter_Offline_POS_Sync.md#acceptance-and-chaos-drills)

## 3. Signup, onboarding, and web handoff

- [ ] **ONB-01 — Connect every landing CTA** to the deployed Flutter registration URL with locale preserved where supported.
- [ ] **ONB-02 — Registration screen**: email, password, business name, country, and phone; legal acknowledgement; call DB-04 rather than writing privileged rows from Flutter. → [Registration](Flutter_POS_Implementation_Plan.md#registration)
- [ ] **ONB-03 — Onboarding wizard**: choose template → review types/rates → name stations → optional first cashier → organization settings → dashboard; enforce fresh-org routing. → [Onboarding](Flutter_POS_Implementation_Plan.md#onboarding)
- [ ] **WEB-01 — Legal pages**: approved Arabic/English privacy policy and terms at localized `/privacy` and `/terms` routes, linked from the footer and Flutter signup.
- [ ] **WEB-02 — Brand assets and adoption**: the Precision Console package, favicon/app icons, and English/Arabic social artwork are delivered in P16; replace remaining placeholders, tokens, fonts, metadata, and app assets across web and Flutter. → [Logo and production assets](Brand_and_Design_System.md#logo-development-brief)
- [ ] **WEB-03 — Content and launch polish**: real social/WhatsApp links, approved testimonials, representative app screenshots, and privacy-conscious analytics. → [Landing maintenance](Landing_Page_Plan.md#maintenance-contract)

## 4. Subscriptions, payments, export, and advanced reporting

- [ ] **BILL-01 — Revalidate provider selection** for launch markets, then integrate Moyasar first for the Gulf plan; evaluate Paymob and Stripe when their target markets are scheduled. Record current fees, platform support, settlement, refund, and webhook requirements before committing.
- [ ] **BILL-02 — Payment webhook**: signature verification, service-role isolation, `provider_event_id` deduplication, idempotent payment ledger entry, safe error handling, and audit visibility. → [Edge Functions](Supabase_Database_Guide.md#64-edge-functions-payments-and-export-workers)
- [ ] **BILL-03 — Plan-limit enforcement** in database triggers/RPCs for stations, station types, cashiers/memberships, and products, plus client affordances. → [Subscription-phase gate](Supabase_Database_Guide.md#subscription-and-payments-phase)
- [ ] **BILL-04 — Subscription lifecycle**: trial expiry, upgrade/downgrade, past-due/suspended behavior, RPC guards, offline replay exception, reconciliation job, and owner management screen.
- [ ] **BILL-05 — Internal administration**: tenant/subscription status, revenue/plan metrics, support-safe impersonation policy if ever needed, and auditable privileged actions.
- [ ] **DATA-01 — Data export foundation after POL-01 approval**: `data.export`, cancellation timestamps, export jobs/RLS, private `data-exports` bucket, trusted worker, signed links, audit events, cleanup, and isolation tests. → [Export delivery order](Reporting_and_Data_Export.md#3-recommended-delivery-order)
- [ ] **DATA-02 — Advanced reporting**: station/product/trend/customer/operational analytics for Growth and Business; add company comparison only with multi-branch authorization. → [Advanced analytics](Reporting_and_Data_Export.md#23-advanced-analytics-growth-and-business)

## 5. Before real money or customer data

- [ ] **LAUNCH-01 — Lock ledger writes behind RPCs** so clients cannot directly insert/update invoice, line-item, or payment ledgers; use an explicitly validated secure-function model. → [Ledger hardening](Supabase_Database_Guide.md#56-lock-ledger-tables-behind-rpcs-before-real-money-data)
- [ ] **LAUNCH-02 — Verify backups and recovery against current Supabase capabilities**. Until automated backups and restore drills are confirmed, run `supabase db dump` before every migration and on a scheduled basis; test a restore.
- [ ] **LAUNCH-03 — Rehearse legacy-client migration**: organization, rooms/tables→stations, types/rates, sessions/events, products/orders, invoices/payments, staff/shifts, and historical report reconciliation. → [Migration rehearsal](Flutter_POS_Implementation_Plan.md#migration-rehearsal)
- [ ] **LAUNCH-04 — Performance and traffic test**: multi-tenant query/index plans, concurrent checkouts, Realtime/device concurrency, signup, report ranges, webhook bursts, export load, and degraded-provider behavior. Record measured capacity instead of relying on vendor-plan assumptions.
- [ ] **LAUNCH-05 — Security review**: RLS/Realtime isolation, JWT staleness, function privilege model, service-role boundaries, signed URLs, Storage paths, PIN handling/rate limits, audit completeness, and dependency scanning.
- [ ] **LAUNCH-06 — Repository ownership decision**: move the Supabase backend to its durable app/backend repository or document why it remains here before a larger team joins.
- [ ] **LAUNCH-07 — Store/distribution readiness**: signed mobile/desktop builds as required, App Store/Play Store submissions, support channel, monitoring, incident runbook, and release/rollback procedure.
- [ ] **LAUNCH-08 — Pilot with 3–5 real centers** as soon as the minimal cashier loop is safe; use their observed workflow problems to reorder non-gate work.

## 6. Post-v1 — deliberately deferred

- [ ] **POST-01 — Custom role/permission management screen**; schema and seeded defaults already provide the seam.
- [ ] **POST-02 — Remaining permission-backed actions** such as invoice void/refund, payout approval, session extension, and booking permissions, each with an RPC check and audit event. → [Permission catalog](Supabase_Database_Guide.md#55-wire-permission-keys-with-each-feature)
- [ ] **POST-03 — Booking operator phase**: online request/confirm/deposit/arrival/cancel flow, three timers, station warnings, and acceptance suite. → [Booking Specification](Booking_Specification.md)
- [ ] **POST-04 — Customer booking application**: browse centers, availability, request, deposit, notifications, history/cancellation, customer auth/RLS, support process, and store submissions. → [Customer application](Booking_Specification.md#5-customer-app-requirements)
- [ ] **POST-05 — Multi-branch owner UX and company exports/reporting**; database hierarchy is ready, authorization and product UX are not.
- [ ] **POST-06 — Growth systems**: referral program and onboarding communication only after consent, attribution, and conversion measures are defined.
- [ ] **POST-07 — Inventory/cost model** before any gross-profit or margin report is introduced.

## Standing concerns

1. **Validate before polish.** The backend foundation is ahead of customer evidence. Put the safe minimal POS in real centers early.
2. **Distribution is labor.** Direct visits, demonstrations, and owner communities are likely as important as web acquisition; begin them alongside the app build.
3. **Offline is the largest scope risk.** It is still a launch requirement. If it changes, record an explicit product decision and adjust safeguards—not an informal omission.
4. **Free-tier economics need measurement.** Starter must create a credible route to Growth rather than absorb support without conversion.
5. **Treat the market as a focused bootstrapped opportunity.** Price acquisition and infrastructure to observed regional demand.
6. **Security gates are not optional polish.** DB-01, LAUNCH-01, LAUNCH-02, LAUNCH-04, and LAUNCH-05 block real financial data.
7. **Maintainability depends on the documentation contract.** Forward migrations only; every RPC has permission and audit rules; decisions land in the owning specification, never only in chat.
