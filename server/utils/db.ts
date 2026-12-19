import { DatabaseSync } from "node:sqlite";
const database = new DatabaseSync("../data/database.db");
database.exec("PRAGMA journal_mode = WAL;");
database.exec("PRAGMA busy_timeout = 5000;");
export default database;