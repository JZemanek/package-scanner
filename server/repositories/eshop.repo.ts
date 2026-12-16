import database from "../utils/db";
import type { Eshop } from "../../shared/eshop.type";

export const findEshopById = async (eshopId: string) => {
  const query = `SELECT 
                    uuid,
                    eshop_name AS "eshopName",
                    eshop_color AS "eshopColor",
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
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };

  return eshop;
};
