import database from "../utils/db";
import type { Eshop } from "../../shared/eshop.type";

export const findEshopById = async (eshopId: string) => {
  const query = `SELECT 
                    uuid,
                    eshop_name AS "eshopName",
                    eshop_shortcut AS "shortcut",
                    created_at AS "createdAt",
                    updated_at AS "updatedAt"
                FROM eshops
                WHERE uuid = $1`;

  const result = await database.query<Eshop>(query, [eshopId]);

  const row = result.rows[0];

  if (row === undefined) {
    throw new Error("Eshop nenalezen.");
  }

  const eshop: Eshop = {
    uuid: row.uuid,
    eshopName: row.eshopName,
    shortcut: row.shortcut,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };

  return eshop;
};

export const findAllEshops = async () => {
  const query = `SELECT uuid AS "eshopId", eshop_shortcut AS "shortcut" FROM eshops;`
  const result = await database.query(query);

  if(result.rows.length < 1){
    throw new Error('Nenalezen žádný eshop.')
  }

  const eshops:{eshopId: string, shortcut: string}[] = result.rows.map((row) => {
    return {
      eshopId: row.eshopId,
      shortcut: row.shortcut
    }
  });

  return eshops;
}