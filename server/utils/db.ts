import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";

const database = new DatabaseSync(
    resolve(process.cwd(), "server/data/database.db")
);

database.exec("PRAGMA journal_mode = WAL;");
database.exec("PRAGMA busy_timeout = 5000;");

export default database;