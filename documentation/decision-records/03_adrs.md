# 03 — Architecture Decision Records (ADR-001 to ADR-006)

| ADR | Context & Decision | Trade-Off & Status |
| :--- | :--- | :--- |
| **ADR-001** | **pnpm Monorepo + NestJS Modular Monolith (`backend-api`)** for all 28 domain modules instead of premature microservices. | Preserves ACID Oracle checkout transactions across modules and simplifies deployment; easy to split later. **Accepted** |
| **ADR-002** | **Direct `node-oracledb` (Thin Mode) + Liquibase SQL** instead of an ORM (`TypeORM`/`Prisma`). | Gives direct control over Oracle `FOR UPDATE` locking, FEFO batch queries, PL/SQL, and zero Instant Client dependencies. **Accepted** |
| **ADR-003** | **Keycloak OIDC PKCE + Backend RBAC Guards** (`JwtAuthGuard` + `RolesGuard`), with env-configurable `OIDC_ISSUER_URI` & `OIDC_JWKS_URI`. | Local Docker runs full Keycloak + Postgres; no-card cloud deployment can swap in a hosted free OIDC provider via `.env` with zero code edits. **Accepted** |
| **ADR-004** | **Decimal Precision (`decimal.js` + `NUMBER(12,2)`)** for prices, BOGO promos, COGS, and gross profit. | Prevents floating-point rounding drift in financial ledgers. **Accepted** |
| **ADR-005** | **Decoupled Python ETL $\rightarrow$ Snowflake** with `SNOWFLAKE_ENABLED` feature/health fallback. | Keeps checkout fast (<100 ms) and prevents 30-day Snowflake trial limits or outages from impacting store sales. **Accepted** |
| **ADR-006** | **No-Card Cloud Hosting Strategy:** Vercel (3 React portals) + Render/Koyeb (NestJS) + Docker local Oracle 23ai Free & Keycloak, keeping repository interfaces clean for optional cloud adapters. | Satisfies zero-card budget while keeping Oracle + Keycloak as the authoritative spec stack locally/in Codespaces. **Accepted** |
