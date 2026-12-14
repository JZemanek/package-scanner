/* eslint-disable prefer-const */
import { getOrdersByAfterAndOffsetFromVk } from "../clients/eshop-rychle.client";
import { findLastSyncByEshopId } from "../repositories/sync.repo";

export const syncOrders = async (eshopId: string) => {
    let offset = 0;
    const lastSync = findLastSyncByEshopId(eshopId);

    let orders = await getOrdersByAfterAndOffsetFromVk(lastSync, offset);

    
}