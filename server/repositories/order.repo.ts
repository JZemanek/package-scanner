import database from '../utils/db';

export const findOrdersByCustomerName = (customerName: string) => {
    const query = `SELECT * FROM orders WHERE customer_name LIKE $1`;
}