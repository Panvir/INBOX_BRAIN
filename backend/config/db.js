import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const database = process.env.DB_NAME || "inbox_brain";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export async function initDb() {
  const setupConnection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || ""
  });

  await setupConnection.query(`CREATE DATABASE IF NOT EXISTS ${mysql.escapeId(database)}`);
  await setupConnection.end();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      content TEXT,
      summary TEXT,
      tasks TEXT,
      priority VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export default pool;
