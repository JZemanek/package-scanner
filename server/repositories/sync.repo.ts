import database from "~~/server/utils/db";

/* export const findLastSyncByEshopId = (eshopId: string): number => {
  const query = `
    SELECT last_successful_sync AS lastSync
    FROM sync_state
    WHERE eshop_id = ?
    `;

  const result = database.prepare(query).get(eshopId);

  if (result === undefined) {
    throw new Error(`Nenalezen záznam synchronizace! Eshop ID: ${eshopId}`);
  }

  if (typeof result.lastSync !== "number") {
    throw new Error("Neplatná hodnota poslední synchronizace!");
  }

  return Number(result.lastSync);
}; */

/* export const updateSync = (eshopId: string, newSyncUnix: number): void => {
  const query = `
        UPDATE sync_state
        SET last_successful_sync = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE eshop_id = ?
    `;

  const stmt = database.prepare(query);
  const result = stmt.run(newSyncUnix, eshopId);

  if (result.changes !== 1) {
    throw new Error(
      `Chyba při aktualizaci synchronizace. Eshop ID: ${eshopId}`
    );
  }
};
 */