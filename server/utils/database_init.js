/* eslint-disable no-unused-vars */

const initDb = () => {

    const ordersTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS orders(
            id INTEGER PRIMARY KEY,
            eshop_id VARCHAR(36 NOT NULL),
            user_id VARCHAR(36) NOT NULL,
            order_number INTEGER NOT NULL,
            shipment_number TEXT,
            customer_name TEXT NOT NULL,
            customer_email TEXT NOT NULL,
            invoice_url TEXT NOT NULL,
            is_scanned INTEGER NOT NULL DEFAULT 0 CHECK (is_scanned IN (0, 1)),
            order_date TEXT NOT NULL,
            scan_date TEXT,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id) REFERENCES users(uuid)
        );`;

        const usersTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS users(
            uuid VARCHAR(36) PRIMARY KEY UNIQUE,
            full_name TEXT NOT NULL UNIQUE,
            role TEXT NOT NULL,
            username TEXT NOT NULL,
            password TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );`;

        const eshopsTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS eshops(
            uuid VARCHAR(36) PRIMARY KEY,
            eshop_name PRIMARY KEY,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );`;
}