import database from '../utils/db';

export const findOrdersByCustomerName = (customerName: string) => {
    const db = database;
    const query = `SELECT * FROM orders WHERE customer_name LIKE ?`;

    const result = db.prepare(query).all(customerName);

}