import { syncStatuses } from "~~/server/clients/eshop-rychle.client";
import { createStatusesByList } from "~~/server/services/status.service";
import { Status } from "~~/shared/status.type";

export default defineEventHandler(async (event) => {
  await requireUserSession(event, {
    status: 401,
    message: "Přístup zamítnut.",
  });

  try {
    const syncResult = await createStatusesByList();
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
      message: "Error while syncing data from Eshop-rychle.",
      cause: error,
    });
  }
});
