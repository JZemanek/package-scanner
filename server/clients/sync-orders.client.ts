import { saveOrdersList } from "../repositories/order.repo";
import { SyncOrderDbData } from "../types/order.type";

type ApiOrder = {
  number: string;
  customer: {
    delivery_information: {
      name: string;
      phone: string;
      email: string;
    };
  };
  invoice_url?: string | null;
  origin: {
    date: {
      date: string;
    };
  };
  delivery: {
    deliveryMethodId: string | null;
    trackingNumber: string | null;
  };
};

export const getOrdersByAfterAndOffset = async (
  lastSync: number,
  offset: number,
  eshopId: string,
  eshopShortcut: string,
) => {
  try {
    const shortcut = eshopShortcut.toUpperCase();
    
    const apiUrl = process.env[`NUXT_API_URL_${shortcut}`];
    const apiToken = process.env[`NUXT_API_TOKEN_${shortcut}`];

    console.log('API URL: ', apiUrl);
    console.log('API Token: ', apiToken);

    if (!apiUrl || !apiToken) {
      throw new Error(`Chybí API konfigurace e-shopu ${shortcut}.`);
    }
    const response = await fetch(
      `${apiUrl}${apiToken}&after=${lastSync}&offset=${offset}&limit=100&orderby=date&order=1`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      // save into log file
      throw createError({
        statusCode: response.status,
        statusMessage: response.statusText,
      });
    }

    const body = await response.json();

    console.log(body);

    const data: ApiOrder[] = body.params.orderList;

    const orders: SyncOrderDbData[] = data.map((order: ApiOrder) => {
      return {
        eshopId: eshopId,
        orderNumber: Number(order.number),
        customerName: order.customer.delivery_information.name,
        customerEmail: order.customer.delivery_information.email,
        customerTel: order.customer.delivery_information.phone,
        invoiceUrl: order.invoice_url ?? null,
        deliveryMethodId: order.delivery.deliveryMethodId,
        trackingNumber: order.delivery.trackingNumber,
        orderDate: new Date(order.origin.date.date),
      };
    });

    const totalOrders = orders.length;
    const failedOrders = await saveOrdersList(orders);

    return {
      totalOrders,
      failedOrders,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
};

/* export const getOrdersByAfterAndOffsetFromFs = async (
  lastSync: number,
  offset: number,
  eshopId: string,
) => {
  const config = useRuntimeConfig();

  try {
    const response = await fetch(
      `${config.apiUrlFs}${config.apiTokenFs}&after=${lastSync}&offset=${offset}&limit=100&orderby=date&order=1`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      // save into log file
      throw createError({
        statusCode: response.status,
        statusMessage: response.statusText,
      });
    }

    // map data
    const data: ApiOrder[] = (await response.json()).data.params.orderList;

    const orders: SyncOrderDbData[] = data.map((order: ApiOrder) => {
      return {
        eshopId: eshopId,
        orderNumber: Number(order.number),
        customerName: order.customer.name,
        customerEmail: order.customer.email,
        customerTel: order.customer.phone,
        invoiceUrl: order.invoice_url ?? null,
        orderDate: new Date(order.origin.date.date),
      };
    });
    const totalOrders = orders.length;
    await saveOrdersList(orders);

    return totalOrders;
  } catch (error) {
    console.log(error);
  }
}; */
