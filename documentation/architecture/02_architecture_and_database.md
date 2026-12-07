# 02 — High-Level Architecture, Auth & Database Design

## 1. Operational & Analytical Architecture
```mermaid
flowchart TD
    ADMIN["SmartMart Admin Portal (React + MUI + ECharts)"] --> PROXY["Nginx / HTTPS Reverse Proxy"]
    STAFF["SmartMart Employee Portal (React + MUI)"] --> PROXY
    SHOP["SmartMart Customer Finder (Public Kiosk / QR)"] --> PROXY

    PROXY --> API["NestJS Modular Monolith API (/api/v1)"]
    ADMIN -. "OIDC Auth Code + PKCE" .-> IDP["Keycloak (Local Docker) / Cloud OIDC"]
    STAFF -. "OIDC Auth Code + PKCE" .-> IDP
    API -. "Verify JWT via JWKS" .-> IDP

    API -->|"node-oracledb Thin Pool"| ORA[("Oracle Database 23ai Free / ATP")]
    API -->|"Local / S3 Storage"| FILES["Product Images & Docs"]

    ORA -->|"Scheduled Incremental Extract"| PY["Python ETL Pipeline"]
    PY -->|"Stage + MERGE"| SF[("Snowflake Data Warehouse")]
    API -->|"snowflake-sdk (Admin Only)"| SF
```

## 2. Operational Oracle Database Model (Initial Conceptual ER)
```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : classifies
    BRANDS ||--o{ PRODUCTS : owns
    PRODUCTS ||--o{ PRODUCT_VARIANTS : defines
    SHELVES ||--o{ PRODUCT_VARIANTS : locates
    PRODUCT_VARIANTS ||--o{ STOCK_BATCHES : stored_in
    PRODUCT_VARIANTS ||--|| INVENTORY_BALANCES : summarizes
    PRODUCT_VARIANTS ||--o{ PRICE_HISTORY : tracks
    OFFERS ||--o{ OFFER_VARIANTS : maps
    PRODUCT_VARIANTS ||--o{ OFFER_VARIANTS : receives
    EMPLOYEES ||--o{ ATTENDANCE_LOGS : clocks
    EMPLOYEES ||--o{ REPLENISHMENT_TASKS : executes
    SALES ||--|{ SALE_ITEMS : contains
    SALE_ITEMS ||--|{ SALE_ITEM_BATCHES : allocates
    SALES ||--|{ PAYMENTS : settled_with
    STOCK_BATCHES ||--o{ STOCK_MOVEMENTS : logs
    STOCK_BATCHES ||--o{ LOSS_RECORDS : writes_off
```

## 3. Concurrency & Financial Rules
- **Row-Level Locking:** Sales checkout executes inside a single Oracle DB transaction acquiring `SELECT ... FOR UPDATE` on `inventory_balances` and eligible `stock_batches` ordered by `expiry_date ASC NULLS LAST` (FEFO).
- **Idempotency:** `sales.idempotency_key` (`UNIQUE`) prevents duplicate checkout deductions on network retries.
- **Exact Money Math:** All amounts stored in Oracle `NUMBER(12,2)` / `NUMBER(12,4)` and computed in NestJS using `decimal.js` (never JavaScript floating-point arithmetic).
- **No Unsold Loss Leakage:** Unsellable (`DAMAGED` / `EXPIRED`) batches are excluded from sellable shelf balances and tracked separately in `loss_records` and Snowflake `FACT_STOCK_LOSS`.
