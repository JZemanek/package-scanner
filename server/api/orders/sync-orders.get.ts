import { SyncOrders } from "~~/server/services/order.service";

export default defineEventHandler(async (event) => {
  await requireUserSession(event, {
    status: 401,
    message: "Přístup zamítnut.",
  });
  
  let syncResult: Awaited<ReturnType<typeof SyncOrders>>;

  try {
    syncResult = await SyncOrders();
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
      message: "Error while syncing data from Eshop-rychle.",
      cause: error,
    });
  }

  if (!syncResult.success) {
    throw createError({
      statusCode: 502,
      statusMessage: "Orders synchronization error.",
      data: { failedEshops: syncResult.failedEshops },
    });
  }
  return syncResult;
});
