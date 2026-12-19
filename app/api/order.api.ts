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
