BEGIN;

-- Odstranění tabulek
DROP TABLE IF EXISTS sync_state;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS eshops;


-- USERS
CREATE TABLE IF NOT EXISTS users (
    uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    barcode_hash TEXT DEFAULT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- ESHOPS
CREATE TABLE IF NOT EXISTS eshops (
    uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    eshop_name VARCHAR(255) NOT NULL UNIQUE,
    eshop_color VARCHAR(7) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- ORDERS
CREATE TABLE IF NOT EXISTS orders (
    uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    eshop_id UUID NOT NULL,
    user_id UUID,
    order_number INTEGER NOT NULL,
    shipment_number TEXT,
    customer_name TEXT NOT NULL,
    customer_email TEXT,
    customer_tel TEXT NOT NULL,
    invoice_url TEXT,
    is_scanned BOOLEAN NOT NULL DEFAULT FALSE,
    order_date TIMESTAMPTZ NOT NULL,
    scan_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(uuid) ON DELETE SET NULL,

    FOREIGN KEY (eshop_id)
        REFERENCES eshops(uuid) ON DELETE RESTRICT,

    UNIQUE (eshop_id, order_number)
);


-- SYNC STATE
CREATE TABLE IF NOT EXISTS sync_state (
    uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    eshop_id UUID NOT NULL UNIQUE,
    last_successful_sync TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (eshop_id)
        REFERENCES eshops(uuid) ON DELETE CASCADE
);


-- INDEXES
CREATE INDEX IF NOT EXISTS idx_orders_shipment_number
    ON orders(shipment_number);

CREATE INDEX IF NOT EXISTS idx_orders_user_id
    ON orders(user_id);

CREATE INDEX IF NOT EXISTS idx_orders_eshop_order_date
    ON orders(eshop_id, order_date DESC);


COMMIT;