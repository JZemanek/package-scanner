import { getPplOrder as getPplOrder } from "~~/server/services/order.service";

export default defineEventHandler(async (event) => {
  await requireUserSession(event, {
    status: 401,
    message: "Přístup zamítnut.",
  });

  const data = await readBody<{
    trackingNo?: string;
    eshopId?: string
  }>(event);

  if (!data?.trackingNo || !data?.eshopId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
      message: 'Chybějící nebo neúplná data.'
    });
  }

  const order = await getPplOrder(
    data.trackingNo,
    data.eshopId
  );

  return order;
});
