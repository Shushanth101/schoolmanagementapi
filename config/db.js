import pg from "pg";
import { configDotenv } from "dotenv";
configDotenv();

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DB_URL,
});

pool.connect()
    .then(() => console.log("database connected"))
    .catch((err) => {
        console.error("database connection failed:", err.message);
        process.exit(1);
    });

export default pool;