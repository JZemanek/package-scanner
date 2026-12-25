import type { OrderTableResponse } from "~~/shared/order.type";

export const getOrderInfoByOrderNumber = (
  orderNumber: string,
  eshopId: number,
) => {
  // Get order information by order number from selected eshop.
};

export const syncOrdersForAllEshops = async () => {
  const result = await fetch("/api/orders/sync-orders", {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-type": "application/json",
    },
  });

  if (!result.ok) {
    return {
      success: false,
      message: result.statusText,
    };
  }

  return result.json();
};

export const returnAllOrders = async () => {
  const response = await fetch("/api/orders", {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-type": "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      `Chyba při načítání objednávek: ${response.status} ${response.statusText}`,
    );
  }
  return result;
};

export const returnOrderByTrackingNoAndEshopId = async (
  eshopId: string,
  trackingNo: string
): Promise<OrderTableResponse> => {
  const response = await fetch("/api/orders/find-order", {
    method: "POST",
    credentials: "include",
    body: JSON.stringify({
      trackingNo: trackingNo,
      eshopId: eshopId
    }),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error);
  }

  const result = await response.json();
  return result;
};
