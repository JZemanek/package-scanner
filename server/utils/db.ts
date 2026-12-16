import { Pool } from "pg";

const database = new Pool({
    max: 3,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

database.on("error", (error) => {
    console.error("PostgreSQL connection error:", error);
});

export default database;