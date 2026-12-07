# 01 — Project Overview, Scope & Requirement Traceability

**Document Version:** 1.0 (Aligned with Baseline Review 2 — 06 Dec 2026)  
**Project:** SmartMart 360 — Intelligent Retail Management & Customer Assistance System  

## 1. Confirmed Version 1 Business Decisions
1. **Payment Handling (`Ref 146` / Spec §14):** **Cash only initially** recorded manually by Cashier, modeled with an extensible `payments` table so external UPI QR or future payment modes can be enabled later without schema breakage.
2. **Customer Availability Display (§19.4):** Displays **status badges by default (`Available`, `Low Stock`, `Out of Stock`)**, configurable per Admin setting to display exact recorded shelf quantities. Always clarifies that recorded stock may exclude items currently in physical carts.
3. **Batch & Expiry Allocation (§17):** **FEFO (Earliest Expiry First)** auto-allocation by default during sales, with optional manual batch selection when clearance/promotional shelves are used. Expired batches are strictly blocked from sale.
4. **Language & Portals (`Ref 150`):** English only in V1 (`admin-web`, `employee-web`, `customer-web`), responsive across desktop, tablet, mobile, and store touchscreens.

## 2. Requirement Traceability Matrix Baseline
| Status | Reference IDs | Technical Modules Covered |
| :--- | :--- | :--- |
| **Accepted / Updated** | `1–12, 19, 26, 28, 30, 34–40, 42–46, 48–53, 55–57, 101–102, 137–155` | Auth & RBAC (`employees`), Products/Brands/Categories/Variants/Shelves, Incoming Stock, Replenishment, Cash Sales (`146`), Pricing & Offers (`BOGO`, `%`, Fixed), Expiry/Damage Loss, Public Customer Product Finder (`150`), Admin Operational & Snowflake Dashboards, Credential Reset (`42, 44`), Revised `147–148, 154`. |
| **Deferred / Excluded (V1)** | `13, 15–17, 20, 23, 29` | Barcode selection, integrated payment gateways, loose-item weighing, automated returns/refunds, multilingual UI, native mobile apps. |
| **Pending Business Decisions** | `14, 18, 21–22, 24–25, 27, 31–33, 41, 47, 54, 58–100`, `103–136, 156–189` | Payroll (`41`), supplier PO workflows, tax/invoices, shelf capacity rules, brand shelf-sharing, reserved/in-transit stock rules, alert thresholds, operating expenses / net profit, kiosk inactivity reset. |

## 3. Roles & Strict Boundaries
- **Admin / Owner:** Full product, variant, category, brand, shelf, pricing, offer, staff, credential reset, loss, and analytics access.
- **Storeroom Employee:** Incoming batch receipts, storeroom balances, replenishment task creation/issuance, damage/expiry logging. Cannot modify selling prices or offers.
- **Shelf Employee:** Replenishment collection & shelf arrangement confirmation, damage/expiry reporting. Cannot modify prices/offers.
- **Cashier:** Product search, manual variant selection, cash sales recording, authorized sales history. Cannot modify prices/offers.
- **Customer (Unauthenticated Public):** Search, filter, view current selling price, active offer, status indicator/stock, shelf code, and rule-based alternatives. Zero access to purchase costs, margins, expiry records, employee data, or storeroom counts.
