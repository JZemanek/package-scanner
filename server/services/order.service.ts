/* import { getOrdersByAfterAndOffsetFromVk } from "../clients/eshop-rychle.client";
import { findLastSyncByuuid } from "../repositories/sync.repo";

export const syncOrders = async (uuid: string) => {
    let offset = 0;
    const lastSync = findLastSyncByuuid(uuid);

    let orders = await getOrdersByAfterAndOffsetFromVk(lastSync, offset);

    
} */

import { OrderTableResponse } from "~~/shared/order.type";
import { getOrdersByAfterAndOffset } from "../clients/sync-orders.client";
import {
  findAllEshops,
  findIfEshopExistsById,
} from "../repositories/eshop.repo";
import {
  findAllOrdersForTable,
  findOrderByTrackingNumberAndEshopId,
} from "../repositories/order.repo";
import {
  findLastSyncByEshopId,
  updateSyncState,
} from "../repositories/sync.repo";

import { setTimeout } from "node:timers/promises";
import { findIfDeliveryExistsByDeliveryIdAndEshopId } from "../repositories/delivery.repo";

export const SyncOrders = async () => {
  const eshops = await findAllEshops();
  const failedEshops: string[] = [];

  for (const eshop of eshops) {
    try {
      const lastSync = Math.floor(
        (await findLastSyncByEshopId(eshop.uuid)).getTime() / 1000,
      );

      const syncStartedAt = new Date();

      await syncOrdersFromEshop(lastSync, eshop.uuid, eshop.shortcut);

      await updateSyncState(eshop.uuid, syncStartedAt);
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
  uuid: string,
  eshopShortcut: string,
) => {
  let isCompleted = false;
  let offset = 0;
  let failedOrders = 0;

  while (!isCompleted) {
    const result = await getOrdersByAfterAndOffset(
      lastSync,
      offset,
      uuid,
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

export const getOrdersForTable = async (): Promise<OrderTableResponse[]> => {
  return await findAllOrdersForTable();
};

export const getPplOrder = async (
  trackingNo: string,
  eshopId: string
) => {
  // Check ppl regex
const pplRegex = /^\d{11}-\d{5}$/;

if (!pplRegex.test(trackingNo)) {
  
  /* throw createError({
    statusCode: 400,
    statusMessage: `Wrong format. Tracking number ${trackingNo} is not supported!`,
    message: "Nepodporovaný formát sledovacího čísla.",
  }); */
}
  console.log('Eshop id: ', eshopId);
  // Check if eshop exists
  if (!(await findIfEshopExistsById(eshopId))) {
    throw createError({
      statusCode: 404,
      statusMessage: `Not found eshop with eshopId ${eshopId}`,
      message:
        "Chyba při kontrole eshopu. Nepodařilo se najít existující eshop.",
    });
  }

  const order: OrderTableResponse = await findOrderByTrackingNumberAndEshopId(
    trackingNo,
    eshopId
  );

  return order;
};
