import { Status } from "~~/shared/status.type";

type StatusCheckOrderResponse = {
  number: number;
  id_order_state: number;
};

export const checkIfOrderStatusIsShipped = async (
  orderNumber: number,
  orderDateUnix: number,
  eshopShortcut: string,
) => {
  const shortcut = eshopShortcut.toUpperCase();

  const apiUrl = process.env[`NUXT_API_URL_${shortcut}`];
  const apiToken = process.env[`NUXT_API_TOKEN_${shortcut}`];

  let status;
  let orders: StatusCheckOrderResponse[] = [];

  try {
    const response = await fetch(
      `${apiUrl}${apiToken}&after=${orderDateUnix - 1}&before=${orderDateUnix + 1}&limit=5&orderby=date&order=1`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );
    orders = await response.json();
  } catch (error) {
    createError({
      statusCode: 500,
      statusMessage: "Internal server error",
      cause: error,
    });
  }

  if (orders.length === 0) {
    createError({
      status: 400,
      statusMessage: `Not found any order between unix dates ${orderDateUnix - 1} and ${orderDateUnix + 1}`,
    });
  }

  const order = orders.find((order) => order.number === orderNumber);

  // Check if order status is 'Objednávka vyřízena'.
  if (order?.id_order_state !== 31955) {
    return {
      success: false,
      message: "Objednávka nemá nastavený stav zpracováno.",
      code: "ST01",
    };
  }

  return {
    success: true,
    message: "Objednávka správně nastavena.",
  };
};

export const syncStatuses = async (eshopShortcut: string):Promise<Status[]> => {
  const shortcut = eshopShortcut.toUpperCase();

  const apiUrl = process.env[`NUXT_API_URL_${shortcut}`];
  const apiToken = process.env[`NUXT_API_TOKEN_${shortcut}`];

  let statuses: Status[] = [];

  try {
    const response = await fetch(`${apiUrl}${apiToken}&&getstates=1`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    const result = await response.json();
    console.log('Result of statuses: ', result)
    statuses = result.params.orderStates;
    console.log('Statuses: ', statuses)
  } catch (error) {
    createError({
      statusCode: 500,
      statusMessage: "Internal server error",
      cause: error,
    });
  }

  return statuses;
};
