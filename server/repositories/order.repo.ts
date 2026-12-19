import database from "../utils/db";
import type { SyncOrderDbData } from "../types/order.type";

export const findOrdersByCustomerName = (customerName: string) => {
  const query = `SELECT * FROM orders WHERE customer_name LIKE $1`;
};

export const saveOrdersList = async (ordersList: SyncOrderDbData[]) => {
  const query = `
    INSERT INTO orders (
        eshop_id,
        order_number,
        customer_name,
        customer_email,
        customer_tel,
        invoice_url,
        order_date,
        tracking_number,
        delivery_method_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    ON CONFLICT (eshop_id, order_number) DO NOTHING;
`;

  let failedOrders = 0;

  for (const order of ordersList) {
    const data = [
      order.eshopId,
      order.orderNumber,
      order.customerName,
      order.customerEmail,
      order.customerTel,
      order.invoiceUrl,
      order.orderDate,
      order.trackingNumber,
      order.deliveryMethodId
    ];

    try {
      const result = await database.query(query, data);

      if (result.rowCount !== 0 && result.rowCount !== 1) {
        throw new Error("Neočekávaný výsledek ukládání.");
      }
    } catch (error) {
      failedOrders++;

      console.error(
        `Chyba při ukládání objednávky č. ${order.orderNumber}.`,
        error,
      );
    }
  }
  return failedOrders;
};
