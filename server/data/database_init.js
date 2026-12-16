/* eslint-disable no-unused-vars */

const initDb = () => {

    const dropTables = `
    DROP TABLE IF EXISTS orders,
    DROP TABLE IF EXISTS users,
    DROP TABLE IF EXISTS eshops,
    DROP TABLE IF EXISTS sync_state
    `;

    const ordersTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS orders(
            uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            eshop_id VARCHAR(36 NOT NULL),
            user_id VARCHAR(36),
            order_number INTEGER NOT NULL,
            shipment_number TEXT,
            customer_name TEXT NOT NULL,
            customer_email TEXT,
            customer_tel TEXT NOT NULL,
            invoice_url TEXT,
            is_scanned INTEGER NOT NULL DEFAULT 0 CHECK (is_scanned IN (0, 1)),
            order_date TEXT NOT NULL,
            scan_date TEXT,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id) REFERENCES users(uuid),
            FOREIGN KEY(eshop_id) REFERENCES eshops(uuid)
        );`;

    const usersTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS users(
            uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            full_name VARCHAR(255) NOT NULL UNIQUE,
            role VARCHAR(50) NOT NULL,
            username VARCHAR(255) NOT NULL UNIQUE,
            password_hash VARCHAR(255) NOT NULL,
            barcode_hash TEXT DEFAULT NULL UNIQUE,
            created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP   
        );`;

const eshopsTableCreateQuery = `
    CREATE TABLE IF NOT EXISTS eshops (
        uuid UUID PRIMARY KEY DEFAULT gen_random_uuid()
        eshop_name VARCHAR(255) UNIQUE NOT NULL,
        eshop_color VARCHAR(7) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
`;

    const syncTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS sync_state (
            uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            last_successful_sync INTEGER,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (eshop_id) REFERENCES eshops(id)
        );`;
}