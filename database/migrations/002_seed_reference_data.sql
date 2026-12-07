--liquibase formatted sql

--changeset smartmart:002-seed-reference-data context:all
--comment: Initial staff matching Keycloak realm, categories, brands, shelves, sample variants & settings

INSERT INTO employees (employee_code, username, full_name, email, phone, address, role_code, employment_status, shift_name)
VALUES ('EMP-001', 'admin.owner', 'SmartMart Owner', 'admin@smartmart.local', '9000000001', 'Main Store Office', 'ADMIN', 'ACTIVE', 'GENERAL');

INSERT INTO employees (employee_code, username, full_name, email, phone, address, role_code, employment_status, shift_name)
VALUES ('EMP-002', 'store.staff', 'Rohan Storeroom', 'storeroom@smartmart.local', '9000000002', 'Warehouse Block A', 'STOREROOM', 'ACTIVE', 'MORNING');

INSERT INTO employees (employee_code, username, full_name, email, phone, address, role_code, employment_status, shift_name)
VALUES ('EMP-003', 'shelf.staff', 'Sneha Shelf', 'shelf@smartmart.local', '9000000003', 'Aisle Operations', 'SHELF', 'ACTIVE', 'MORNING');

INSERT INTO employees (employee_code, username, full_name, email, phone, address, role_code, employment_status, shift_name)
VALUES ('EMP-004', 'cashier.desk', 'Vikram Cashier', 'cashier@smartmart.local', '9000000004', 'Checkout Counter 1', 'CASHIER', 'ACTIVE', 'MORNING');

INSERT INTO categories (name, description) VALUES ('Groceries', 'Staples, flours, rice and grains');
INSERT INTO categories (name, description) VALUES ('Fruits', 'Packaged fresh fruits');
INSERT INTO categories (name, description) VALUES ('Vegetables', 'Packaged fresh vegetables');
INSERT INTO categories (name, description) VALUES ('Dairy', 'Milk, curd, butter and cheese');
INSERT INTO categories (name, description) VALUES ('Beverages', 'Tea, coffee and soft drinks');
INSERT INTO categories (name, description) VALUES ('Snacks', 'Biscuits, chips and namkeen');
INSERT INTO categories (name, description) VALUES ('Personal Care', 'Soaps, shampoos and hygiene');
INSERT INTO categories (name, description) VALUES ('Household Products', 'Detergents and home cleaners');

INSERT INTO brands (name) VALUES ('Aashirvaad');
INSERT INTO brands (name) VALUES ('Fortune');
INSERT INTO brands (name) VALUES ('SmartFresh');

INSERT INTO shelves (shelf_code, aisle_zone, description, max_capacity, is_clearance)
VALUES ('GW01', 'Aisle 1 - Grains & Flour', 'Wheat 500 g shelf', 100, 0);
INSERT INTO shelves (shelf_code, aisle_zone, description, max_capacity, is_clearance)
VALUES ('GW02', 'Aisle 1 - Grains & Flour', 'Wheat 1 kg shelf', 100, 0);
INSERT INTO shelves (shelf_code, aisle_zone, description, max_capacity, is_clearance)
VALUES ('GW03', 'Aisle 1 - Grains & Flour', 'Wheat 2 kg shelf', 80, 0);
INSERT INTO shelves (shelf_code, aisle_zone, description, max_capacity, is_clearance)
VALUES ('FA01', 'Aisle 2 - Fresh Produce', 'Red Apple Pack shelf', 60, 0);
INSERT INTO shelves (shelf_code, aisle_zone, description, max_capacity, is_clearance)
VALUES ('CL01', 'Aisle 9 - Clearance Corner', 'Approved near-expiry clearance shelf', 50, 1);

INSERT INTO products (name, description, category_id, brand_id)
VALUES ('Whole Wheat Flour', 'Stone-ground chakki atta packaged in sealed bags', 1, 1);
INSERT INTO products (name, description, category_id, brand_id)
VALUES ('Red Apple Pack', 'Pre-packed fresh apples ready for checkout', 2, 3);

INSERT INTO product_variants (sku_code, product_id, package_size, measurement_unit, shelf_id, regular_price)
VALUES ('PRD001', 1, 500, 'GRAMS', 1, 32.00);
INSERT INTO product_variants (sku_code, product_id, package_size, measurement_unit, shelf_id, regular_price)
VALUES ('PRD002', 1, 1, 'KILOGRAMS', 2, 58.00);
INSERT INTO product_variants (sku_code, product_id, package_size, measurement_unit, shelf_id, regular_price)
VALUES ('PRD003', 1, 2, 'KILOGRAMS', 3, 110.00);
INSERT INTO product_variants (sku_code, product_id, package_size, measurement_unit, shelf_id, regular_price)
VALUES ('PRD006', 2, 1, 'PACKETS', 4, 140.00);

INSERT INTO inventory_balances (variant_id, storeroom_qty, shelf_qty, reserved_qty) VALUES (1, 40, 25, 0);
INSERT INTO inventory_balances (variant_id, storeroom_qty, shelf_qty, reserved_qty) VALUES (2, 50, 30, 0);
INSERT INTO inventory_balances (variant_id, storeroom_qty, shelf_qty, reserved_qty) VALUES (3, 30, 15, 0);
INSERT INTO inventory_balances (variant_id, storeroom_qty, shelf_qty, reserved_qty) VALUES (4, 20, 12, 0);

INSERT INTO stock_batches (variant_id, batch_code, received_qty, remaining_storeroom_qty, remaining_shelf_qty, purchase_cost, expiry_date, status, received_by_emp_id)
VALUES (1, 'BCH-PRD001-01', 65, 40, 25, 24.00, ADD_MONTHS(TRUNC(SYSDATE), 6), 'ACTIVE', 2);
INSERT INTO stock_batches (variant_id, batch_code, received_qty, remaining_storeroom_qty, remaining_shelf_qty, purchase_cost, expiry_date, status, received_by_emp_id)
VALUES (2, 'BCH-PRD002-01', 80, 50, 30, 44.00, ADD_MONTHS(TRUNC(SYSDATE), 6), 'ACTIVE', 2);
INSERT INTO stock_batches (variant_id, batch_code, received_qty, remaining_storeroom_qty, remaining_shelf_qty, purchase_cost, expiry_date, status, received_by_emp_id)
VALUES (3, 'BCH-PRD003-01', 45, 30, 15, 85.00, ADD_MONTHS(TRUNC(SYSDATE), 6), 'ACTIVE', 2);
INSERT INTO stock_batches (variant_id, batch_code, received_qty, remaining_storeroom_qty, remaining_shelf_qty, purchase_cost, expiry_date, status, received_by_emp_id)
VALUES (4, 'BCH-PRD006-01', 32, 20, 12, 105.00, TRUNC(SYSDATE) + 14, 'ACTIVE', 2);

INSERT INTO app_settings (setting_key, setting_value) VALUES ('CUSTOMER_AVAILABILITY_MODE', 'BADGE');
INSERT INTO app_settings (setting_key, setting_value) VALUES ('NEAR_EXPIRY_ALERT_DAYS', '15');

INSERT INTO etl_watermarks (pipeline_name, last_watermark_ts)
VALUES ('ORACLE_TO_SNOWFLAKE_MAIN', TIMESTAMP '2026-01-01 00:00:00 +00:00');
