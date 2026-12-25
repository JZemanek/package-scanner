import { getAllStatuses } from "~~/server/services/status.service";

export default defineEventHandler(async (event) => {
  await requireUserSession(event, {
    status: 401,
    message: "Přístup zamítnut.",
  });
  const statuses = await getAllStatuses();
  return statuses;
});
