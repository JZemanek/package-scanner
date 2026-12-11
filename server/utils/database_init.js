/* eslint-disable no-unused-vars */

const initDb = () => {

    const ordersTableCreateQuery = `
        CREATE TABLE IF NOT EXISTS orders(
            id INTEGER PRIMARY KEY,
            eshop_id TINYINT NOT NULL CHECK(eshop_id IN (0, 1)),
            external_id INTEGER NOT NULL,
            order_number INTEGER NOT NULL,
            shipment_number TEXT,
            customer_name TEXT,
            customer_email TEXT,
            invoiceUrl TEXT NOT NULL,
            is_scanned INTEGER NOT NULL DEFAULT 0 CHECK (is_scanned IN (0, 1)),
            order_date TEXT NOT NULL,
            scan_date TEXT,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );`
}