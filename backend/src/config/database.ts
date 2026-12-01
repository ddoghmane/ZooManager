
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({
  path: resolve(process.cwd(), "../.env"),
});

const database = mysql.createPool({
  host: "127.0.0.1",
  port: 3306,
  user: "zoomanager",
  password: process.env.MYSQL_PASSWORD,
  database: "zoomanager",
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default database;

