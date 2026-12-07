# 04 — Implementation Roadmap & Free Hosting Plan

## Phased Delivery Plan
1. **Phase 3 (Current): Monorepo & Local Infrastructure** — `pnpm` workspaces, `.env.example`, Docker Compose (`Oracle Database 23ai Free`, `Keycloak + PostgreSQL`), Liquibase folder setup.
2. **Phase 4: Backend & Oracle Foundation** — NestJS `backend-api`, `OracleModule` connection pool, Liquibase Core Schema (`V001__core_schema.sql`), `JwtAuthGuard`, `RolesGuard`, Swagger `/docs`, Health & Pino logging.
3. **Phase 5: Master Data & Admin CRUD** — Categories, Brands, Shelves, Products, Variants, Pricing History, Promotional Offers, Employees & Attendance.
4. **Phase 6–7: Inventory, Receipts & Replenishment** — Stock Batches, Storeroom Incoming Stock, Replenishment Assignment & Shelf Confirmation, Damage/Expiry Losses & Alerts.
5. **Phase 8: Atomic Cashier Sales Checkout** — Server-side price/offer calculation (fixed, %, BOGO), FEFO batch deduction, Cash manual payment recording, Idempotency.
6. **Phase 9: Public Customer Product Finder (`customer-web`)** — Kiosk/mobile UI, search + suggestions, filters, shelf location, availability badge/count setting, rule-based alternatives, QR entry.
7. **Phase 10–12: Operational BI, Python ETL & Snowflake** — Operational ECharts dashboards, Python incremental watermark ETL (`Oracle -> Snowflake`), Star Schema views, Admin Snowflake Analytics ECharts.
8. **Phase 13–15: Testing, Cloud Deployment & Manuals** — Jest/Vitest/Supertest/Playwright/Pytest/k6, Vercel + Render/Koyeb + CI/CD, 5 role User Manuals.

## Free No-Card Continuous Access Plan
- **Frontends (`admin-web`, `employee-web`, `customer-web`):** Deploy to **Vercel** (3 separate projects from this monorepo, permanently online HTTPS URLs, \$0 no card).
- **Backend API (`backend-api`):** Deploy to **Render Free** or **Koyeb** (no card; sleeps after 15 min idle on Render Free, wakes on request).
- **OIDC Identity:** **Keycloak** in local Docker Compose (`docker-compose.yml`), or point `OIDC_*` env vars to a no-card hosted OIDC free tier (e.g., Auth0 Free) when running NestJS on 512 MB Render containers.
- **Oracle DB & Snowflake:** **Oracle Database 23ai Free** in local Docker / GitHub Codespaces (100% free) + **Snowflake 30-day Free Trial** (`AUTO_SUSPEND = 60`).
