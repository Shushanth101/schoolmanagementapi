/**
 * Note:
 * This project is implemented using PostgreSQL, primarily due to the availability of free hosting.
 * The design is database-agnostic and can be easily adapted to MySQL if needed.
 * I am continuously learning and improving my database skills.
 */

import pg from "pg";
import { configDotenv } from "dotenv";
configDotenv();

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DB_URL,
    ssl: { rejectUnauthorized: false }
});

export default pool;