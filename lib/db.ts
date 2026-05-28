import mysql, { type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

let pool: mysql.Pool | null = null;
type DbValue = string | number | boolean | null;

export function hasDatabaseConfig() {
  return Boolean(
    process.env.DB_HOST &&
      process.env.DB_NAME &&
      process.env.DB_USER &&
      process.env.DB_PASSWORD,
  );
}

export function getPool() {
  if (!hasDatabaseConfig()) {
    throw new Error("MySQL environment variables are missing.");
  }

  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      charset: "utf8mb4",
      waitForConnections: true,
      connectionLimit: 10,
      multipleStatements: true,
    });
  }

  return pool;
}

export async function selectRows<T extends RowDataPacket[]>(
  sql: string,
  values: DbValue[] = [],
) {
  const [rows] = await getPool().query<T>(sql, values);
  return rows;
}

export async function executeQuery(sql: string, values: DbValue[] = []) {
  const [result] = await getPool().execute<ResultSetHeader>(sql, values);
  return result;
}

export async function runSqlScript(sql: string) {
  await getPool().query(sql);
}
