# SmartMart 360 — Intelligent Retail Management & Customer Assistance System

Commercial-grade, API-first retail management platform unifying **Admin Operations**, **Role-Based Staff Workflows (Storeroom, Shelf, Cashier)**, a **Public Kiosk / QR Customer Product Finder**, and an **Oracle (OLTP) $\rightarrow$ Python ETL $\rightarrow$ Snowflake (OLAP)** analytics pipeline.

## Confirmed Architecture & Stack
- **Monorepo:** `pnpm` workspaces (`apps/*`, `packages/*`)
- **Three React Portals:** `admin-web`, `employee-web`, `customer-web` (React 18, TypeScript, Vite, Material UI, TanStack Query, React Hook Form + Zod, Apache ECharts)
- **Central Backend:** NestJS modular monolith (`backend-api`, Express, Swagger/OpenAPI, Pino, Throttler, Helmet)
- **Operational Database:** Oracle Database 23ai Free / OCI ATP via `node-oracledb` (Thin Mode) + Liquibase migrations
- **Identity & Access:** Keycloak OIDC + OAuth 2.0 Authorization Code + PKCE (with env-driven OIDC URIs for no-card cloud OIDC compatibility)
- **Data Engineering & BI:** Python incremental ETL (`python-oracledb` + `snowflake-connector-python`) $\rightarrow$ Snowflake Data Warehouse $\rightarrow$ NestJS (`snowflake-sdk`) $\rightarrow$ React ECharts

## Documentation Baseline (`documentation/`)
- [01 - Project Overview & Traceability](documentation/requirements/01_project_overview_and_traceability.md)
- [02 - High-Level Architecture & Database Design](documentation/architecture/02_architecture_and_database.md)
- [03 - Architecture Decision Records (ADR-001 to ADR-006)](documentation/decision-records/03_adrs.md)
- [04 - Development Roadmap & Free Hosting Plan](documentation/implementation/04_roadmap_and_hosting.md)

## Quick Start (Phase 3 Infrastructure)
```bash
cp .env.example .env
docker compose up -d
```
*(Follow step-by-step modules starting from Phase 3 & Phase 4 in the Roadmap.)*
