import { Status } from "~~/shared/status.type";
import { findAllStatuses, saveStatusList } from "../repositories/status.repo";
import { findAllEshops } from "../repositories/eshop.repo";
import { syncStatuses } from "../clients/eshop-rychle.client";

export const createStatusesByList = async () => {
  const eshops = await findAllEshops();
  for (const eshop of eshops) {
    try {
      const statuses = await syncStatuses(eshop.shortcut);
      await saveStatusList(statuses);
    } catch (error) {
      throw createError({
        status: 500,
        statusMessage: "Internal server error.",
        message: "Error while sync statuses from Eshop-rychle.",
        cause: error,
      });
    }
  }
};

export const getAllStatuses = async ():Promise<Status[]> => {
  return await findAllStatuses();
};