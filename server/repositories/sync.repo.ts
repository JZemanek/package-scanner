import database from "~~/server/utils/db";

export const findLastSyncByEshopId = async (eshopId: string): Promise<Date> => {
  const query = `
        SELECT last_successfull_sync AS "lastSync"
        FROM sync_state
        WHERE eshop_id = $1
    `;

  const result = await database.query<{
    lastSync: Date | null;
  }>(query, [eshopId]);

  const row = result.rows[0];

  if (row === undefined) {
    throw new Error(`Nenalezen záznam synchronizace! Eshop ID: ${eshopId}`);
  }

  if (!(row.lastSync instanceof Date)) {
    throw new Error("Neplatná hodnota poslední synchronizace!");
  }

  return row.lastSync;
};

export const updateSyncState = async (eshopId: string, newSyncDate: Date) => {
  const query = `
        UPDATE sync_state
        SET last_successfull_sync = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE eshop_id = $2
    `;

  const result = await database.query(query, [newSyncDate, eshopId]);

  if (result.rowCount !== 1) {
    throw new Error("Nepodařilo se aktualizovat záznam synchronizace.");
  }
};
