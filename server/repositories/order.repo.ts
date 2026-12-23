import database from "../utils/db";
import type { SyncOrderDbData } from "../types/order.type";
import { OrderTableResponse } from "../../shared/order.type";
import { renameDeliveryName } from "../utils/order.util";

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
    ON CONFLICT (eshop_id, order_number, tracking_number)
DO NOTHING;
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
      order.deliveryMethodId,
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

export const findOrderByTrackingNumberAndEshopId = async (
  trackingNumber: string,
  eshopId: string
): Promise<OrderTableResponse> => {
  const query = `SELECT
        o.order_number AS "orderNo",
        o.customer_name AS "customerName",
        o.customer_email AS "customerEmail",
        o.customer_tel AS "customerTel",
        d.uuid AS "deliveryUuid",
        d.delivery_type AS "deliveryName",
        o.shipment_number AS "shipmentNo",
        o.order_date AS "orderDate",
        o.scan_date AS "scanDate",
        u.full_name AS "scannedBy",
        o.is_scanned AS "scanned",
        e.uuid AS "eshopUuid",
        e.eshop_name AS "eshopName",
        e.eshop_shortcut AS "eshopShortcut",
        e.eshop_color AS "eshopColor",
        s.uuid AS "statusUuid",
        s.name AS "statusName"
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.uuid
        LEFT JOIN deliveries d ON o.delivery_method_id = d.uuid
        LEFT JOIN eshops e ON o.eshop_id = e.uuid
        LEFT JOIN statuses s ON o.status = s.uuid
        WHERE e.uuid = $1
        AND o.tracking_number = $2
        ;`;

  const data = [eshopId, trackingNumber];

  const result = await database.query(query, data);

  const orders: OrderTableResponse[] = result.rows.map((row) => {
    return {
      orderNo: row.orderNo,
      customerName: row.customerName,
      customerEmail: row.customerEmail,
      customerTel: row.customerTel,
      delivery: {
        uuid: row.deliveryUuid,
        name: renameDeliveryName(row.deliveryName),
      },
      shipmentNo: row.shipmentNo ?? null,
      orderDate: row.orderDate,
      scanDate: row.scanDate ?? null,
      scannedBy: row.scannedBy ?? null,
      scanned: row.scanned,
      eshop: {
        uuid: row.eshopUuid,
        name: row.eshopName,
        shortcut: row.eshopShortcut,
        color: row.eshopColor,
      },
      status: {
        uuid: row.statusUuid,
        name: row.statusName,
      },
    };
  });

  console.log('Result: ', result);
  console.log('Orders: ', orders);

  if (!orders[0]) {
    throw createError({
      statusCode: 404,
      statusMessage: "Not find order by tracking no, eshop id and delivery no.",
      message: "Nepodařilo se najít a zkontrolovat objednávku.",
    });
  }

  return orders[0];
};

export const findAllOrdersForTable = async (): Promise<
  OrderTableResponse[]
> => {
  const query = `SELECT
        o.order_number AS "orderNo",
        o.customer_name AS "customerName",
        o.customer_email AS "customerEmail",
        o.customer_tel AS "customerTel",
        d.uuid AS "deliveryUuid",
        d.delivery_type AS "deliveryName",
        o.shipment_number AS "shipmentNo",
        o.order_date AS "orderDate",
        o.scan_date AS "scanDate",
        u.full_name AS "scannedBy",
        o.is_scanned AS "scanned",
        e.uuid AS "eshopUuid",
        e.eshop_name AS "eshopName",
        e.eshop_shortcut AS "eshopShortcut",
        e.eshop_color AS "eshopColor",
        s.uuid AS "statusUuid",
        s.name AS "statusName"
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.uuid
        LEFT JOIN deliveries d ON o.delivery_method_id = d.uuid
        LEFT JOIN eshops e ON o.eshop_id = e.uuid
        LEFT JOIN statuses s ON o.status = s.uuid;`;

  const result = await database.query(query);

  if (result.rows.length === 0) {
    return [];
  }

  const orders: OrderTableResponse[] = result.rows.map((row) => {
    return {
      orderNo: row.orderNo,
      customerName: row.customerName,
      customerEmail: row.customerEmail,
      customerTel: row.customerTel,
      delivery: {
        uuid: row.deliveryUuid,
        name: renameDeliveryName(row.deliveryName),
      },
      shipmentNo: row.shipmentNo ?? null,
      orderDate: row.orderDate,
      scanDate: row.scanDate ?? null,
      scannedBy: row.scannedBy ?? null,
      scanned: row.scanned,
      eshop: {
        uuid: row.eshopUuid,
        name: row.eshopName,
        shortcut: row.eshopShortcut,
        color: row.eshopColor,
      },
      status: {
        uuid: row.statusUuid,
        name: row.statusName,
      },
    };
  });
  return orders;
};
