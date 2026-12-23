import database from "../utils/db";

export const findIfDeliveryExistsByDeliveryIdAndEshopId = async (
  deliveryId: string,
  eshopId: string,
): Promise<boolean> => {
  const query = `SELECT EXISTS(SELECT 1 FROM deliveries WHERE uuid = $1 AND eshop_id = $2) AS exists`;

  const result = await database.query<{ exists: boolean }>(query, [
    deliveryId,
    eshopId,
  ]);

  return result.rows[0]?.exists ?? false;
};
