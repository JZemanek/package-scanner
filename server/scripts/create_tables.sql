BEGIN;

DROP TABLE IF EXISTS orders CASCADE;

DROP TABLE IF EXISTS sync_state CASCADE;

DROP TABLE IF EXISTS deliveries CASCADE;

DROP TABLE IF EXISTS users CASCADE;

DROP TABLE IF EXISTS eshops CASCADE;

DROP TABLE IF EXISTS statuses CASCADE;

-- USERS
CREATE TABLE
    users (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        full_name VARCHAR(255) NOT NULL UNIQUE,
        role VARCHAR(50) NOT NULL,
        username VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        barcode_hash TEXT DEFAULT NULL UNIQUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

-- ESHOPS
CREATE TABLE
    eshops (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        eshop_name VARCHAR(255) NOT NULL UNIQUE,
        eshop_shortcut VARCHAR(10) NOT NULL UNIQUE,
        eshop_color VARCHAR(7) NOT NULL UNIQUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

-- STATUSES  (musí být před orders!)
CREATE TABLE
    statuses (
        uuid UUID PRIMARY KEY NOT NULL,
        id INTEGER NOT NULL,
        name VARCHAR(255) NOT NULL,
        is_completed BOOLEAN NOT NULL DEFAULT FALSE,
        UNIQUE (id)
    );

-- DELIVERIES
CREATE TABLE
    deliveries (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        delivery_type TEXT NOT NULL,
        eshop_id UUID NOT NULL,
        FOREIGN KEY (eshop_id) REFERENCES eshops (uuid) ON DELETE RESTRICT
    );

-- ORDERS
CREATE TABLE
    orders (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        eshop_id UUID NOT NULL,
        user_id UUID,
        order_number INTEGER NOT NULL,
        shipment_number TEXT,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_tel TEXT NOT NULL,
        invoice_url TEXT,
        tracking_number TEXT,
        delivery_method_id UUID NOT NULL, -- ← bylo TEXT, musí být UUID
        is_scanned BOOLEAN NOT NULL DEFAULT FALSE,
        status UUID NOT NULL,
        order_date TIMESTAMPTZ NOT NULL,
        scan_date TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (uuid) ON DELETE SET NULL,
        FOREIGN KEY (eshop_id) REFERENCES eshops (uuid) ON DELETE RESTRICT,
        FOREIGN KEY (delivery_method_id) REFERENCES deliveries (uuid) ON DELETE RESTRICT,
        FOREIGN KEY (status) REFERENCES statuses (uuid) ON DELETE SET NULL,
        UNIQUE NULLS NOT DISTINCT (eshop_id, order_number, tracking_number)
    );

-- SYNC STATE
CREATE TABLE
    sync_state (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        eshop_id UUID NOT NULL UNIQUE,
        last_successful_sync TIMESTAMPTZ,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (eshop_id) REFERENCES eshops (uuid) ON DELETE CASCADE
    );

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_orders_shipment_number ON orders (shipment_number);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);

CREATE INDEX IF NOT EXISTS idx_orders_eshop_order_date ON orders (eshop_id, order_date DESC);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);

COMMIT;