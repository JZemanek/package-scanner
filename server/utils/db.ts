import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("../data/database.db");
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA busy_timeout = 5000;");
export default db;