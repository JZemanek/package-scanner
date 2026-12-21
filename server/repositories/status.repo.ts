import database from "../utils/db";
import type { Status } from "../../shared/status.type";

export const saveStatusList = async (statusList: Status[]): Promise<void> => {
  const query = `INSERT INTO statuses VALUES($1, $2, $3, $4)`;

  console.log(statusList);

  for (const status of statusList) {
    const data = [status.uuid, status.id, status.name, status.isCompleted];

    try {
      const result = await database.query(query, data);

      if (result.rowCount !== 0 && result.rowCount !== 1) {
        throw new Error("Neočekávaný výsledek ukládání.");
      }
    } catch (error) {
      console.error(
        `Chyba při ukládání stavu č. ${status.uuid} - ${status.name}.`,
        error,
      );
    }
  }
};