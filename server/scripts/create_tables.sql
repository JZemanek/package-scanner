BEGIN;

-- Odstranění tabulek
DROP TABLE IF EXISTS sync_state;

DROP TABLE IF EXISTS orders;

DROP TABLE IF EXISTS users;

DROP TABLE IF EXISTS eshops;

DROP TABLE IF EXISTS deliveries;

DROP TABLE IF EXISTS statuses;

-- USERS
CREATE TABLE
    IF NOT EXISTS users (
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
    IF NOT EXISTS eshops (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        eshop_name VARCHAR(255) NOT NULL UNIQUE,
        eshop_shortcut VARCHAR(10) NOT NULL UNIQUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

-- Delivery methods
CREATE TABLE
    IF NOT EXISTS deliveries (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        delivery_type TEXT NOT NULL,
        eshop_id UUID NOT NULL,
        FOREIGN KEY (eshop_id) REFERENCES eshops (uuid) ON DELETE RESTRICT
    )

    -- ORDERS
CREATE TABLE
    IF NOT EXISTS orders (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        eshop_id UUID NOT NULL,
        user_id UUID,
        order_number INTEGER NOT NULL,
        shipment_number TEXT,
        customer_name TEXT NOT NULL,
        customer_email TEXT,
        customer_tel TEXT NOT NULL,
        invoice_url TEXT,
        tracking_number TEXT,
        delivery_method_id TEXT NOT NULL,
        is_scanned BOOLEAN NOT NULL DEFAULT FALSE,
        order_date TIMESTAMPTZ NOT NULL,
        scan_date TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (uuid) ON DELETE SET NULL,
        FOREIGN KEY (eshop_id) REFERENCES eshops (uuid) ON DELETE RESTRICT,
        FOREIGN KEY (delivery_method_id) REFERENCES deliveries (uuid) ON DELETE SET NULL,
        UNIQUE (eshop_id, order_number, tracking_number)
    );

-- SYNC STATE
CREATE TABLE
    IF NOT EXISTS sync_state (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        eshop_id UUID NOT NULL UNIQUE,
        last_successfull_sync TIMESTAMPTZ,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (eshop_id) REFERENCES eshops (uuid) ON DELETE CASCADE
    );

-- STATUSES
CREATE TABLE 
    IF NOT EXISTS statuses (
        uuid UUID PRIMARY KEY NOT NULL,
        id INTEGER NOT NULL,
        name VARCHAR(255) NOT NULL,
        is_completed BOOLEAN NOT NULL DEFAULT FALSE,
        UNIQUE (uuid, id)
    ) 

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_orders_shipment_number ON orders (shipment_number);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);

CREATE INDEX IF NOT EXISTS idx_orders_eshop_order_date ON orders (eshop_id, order_date DESC);

COMMIT;