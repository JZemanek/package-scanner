/* import { getOrdersByAfterAndOffsetFromVk } from "../clients/eshop-rychle.client";
import { findLastSyncByEshopId } from "../repositories/sync.repo";

export const syncOrders = async (eshopId: string) => {
    let offset = 0;
    const lastSync = findLastSyncByEshopId(eshopId);

    let orders = await getOrdersByAfterAndOffsetFromVk(lastSync, offset);

    
} */

import { getOrdersByAfterAndOffset } from "../clients/sync-orders.client";
import { findAllEshops } from "../repositories/eshop.repo";
import {
  findLastSyncByEshopId,
  updateSyncState,
} from "../repositories/sync.repo";

import { setTimeout } from "node:timers/promises";

export const SyncOrders = async () => {
  const eshops = await findAllEshops();
  const failedEshops: string[] = [];

  for (const eshop of eshops) {
    try {
      const lastSync = Math.floor(
        (await findLastSyncByEshopId(eshop.eshopId)).getTime() / 1000,
      );

      const syncStartedAt = new Date();

      await syncOrdersFromEshop(lastSync, eshop.eshopId, eshop.shortcut);

      await updateSyncState(eshop.eshopId, syncStartedAt);
    } catch (error) {
      failedEshops.push(eshop.shortcut);

      console.error(`Synchronizace e-shopu ${eshop.shortcut} selhala.`, error);
    }
  }

  return {
    success: failedEshops.length === 0,
    failedEshops,
  };
};

const syncOrdersFromEshop = async (
  lastSync: number,
  eshopId: string,
  eshopShortcut: string,
) => {
  let isCompleted = false;
  let offset = 0;
  let failedOrders = 0;

  while (!isCompleted) {
    const result = await getOrdersByAfterAndOffset(
      lastSync,
      offset,
      eshopId,
      eshopShortcut,
    );

    failedOrders += result.failedOrders;

    if (result.totalOrders < 100) {
      isCompleted = true;
    } else {
      offset += 100;
      await setTimeout(11_000);
    }
  }

  if (failedOrders > 0) {
    throw new Error(`Nepodařilo se uložit ${failedOrders} objednávek.`);
  }
};

export const isOrderDeliveryMethodPpl = (methodId: string): boolean => {
  if (
    methodId === "430dac6e-7f63-11f1-abeb-e43d1aa285d6" ||
    methodId === "430dad03-7f63-11f1-abeb-e43d1aa285d6" ||
    methodId === "707178d1-7f63-11f1-87e9-e43d1aa285d6" ||
    methodId === "7071796f-7f63-11f1-87e9-e43d1aa285d6"
  ) {
    return true;
  }
  return false;
};
