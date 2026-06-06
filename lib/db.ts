import mysql, { type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { defaultSiteData } from "./content";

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

function createPool() {
  return mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60_000,
    connectTimeout: 60_000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10_000,
    multipleStatements: true,
  });
}

export function getPool() {
  if (!hasDatabaseConfig()) {
    throw new Error("MySQL environment variables are missing.");
  }

  if (!pool) {
    pool = createPool();
  }

  return pool;
}

function isTransientDbError(error: unknown) {
  if (!(error instanceof Error)) {
    return false;
  }

  const code = (error as NodeJS.ErrnoException).code;
  const message = error.message.toLowerCase();

  return (
    code === "ECONNRESET" ||
    code === "ECONNREFUSED" ||
    code === "ETIMEDOUT" ||
    code === "EPIPE" ||
    code === "PROTOCOL_CONNECTION_LOST" ||
    message.includes("econnreset") ||
    message.includes("connection lost") ||
    message.includes("server has gone away")
  );
}

async function resetPool() {
  if (!pool) {
    return;
  }

  const currentPool = pool;
  pool = null;

  try {
    await currentPool.end();
  } catch {
    // Ignore pool shutdown errors after a dropped connection.
  }
}

async function withDbRetry<T>(operation: () => Promise<T>, retries = 3) {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (!isTransientDbError(error) || attempt === retries) {
        throw error;
      }

      await resetPool();
      await new Promise((resolve) => {
        setTimeout(resolve, 250 * (attempt + 1));
      });
    }
  }

  throw lastError;
}

export async function selectRows<T extends RowDataPacket[]>(
  sql: string,
  values: DbValue[] = [],
) {
  return withDbRetry(async () => {
    const [rows] = await getPool().query<T>(sql, values);
    return rows;
  });
}

export async function executeQuery(sql: string, values: DbValue[] = []) {
  return withDbRetry(async () => {
    const [result] = await getPool().execute<ResultSetHeader>(sql, values);
    return result;
  });
}

export async function runSqlScript(sql: string) {
  return withDbRetry(async () => {
    await getPool().query(sql);
  });
}

let serviceHeadlineTableReady = false;

export async function ensureServiceHeadlineTable() {
  if (serviceHeadlineTableReady) {
    return;
  }

  await runSqlScript(`
    CREATE TABLE IF NOT EXISTS service_headline_items (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      sort_order INT UNSIGNED NOT NULL DEFAULT 0,
      title VARCHAR(180) NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      image_public_id VARCHAR(255) NULL,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  serviceHeadlineTableReady = true;
}

let heroSlidesReady = false;

export async function ensureHeroSlides() {
  if (heroSlidesReady) {
    return;
  }

  const rows = await selectRows<(RowDataPacket & { count: number })[]>(
    "SELECT COUNT(*) AS count FROM hero_slides",
  );
  const count = Number(rows[0]?.count ?? 0);

  if (count > 0) {
    heroSlidesReady = true;
    return;
  }

  for (const slide of defaultSiteData.heroSlides) {
    if (slide.id == null) {
      continue;
    }

    await executeQuery(
      `INSERT INTO hero_slides
       (id, sort_order, image_url, image_public_id, image_alt, title, subtitle, description, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slide.id,
        slide.sortOrder,
        slide.imageUrl,
        slide.imagePublicId ?? null,
        slide.imageAlt,
        slide.title,
        slide.subtitle,
        slide.description,
        slide.isActive === false ? 0 : 1,
      ],
    );
  }

  heroSlidesReady = true;
}
