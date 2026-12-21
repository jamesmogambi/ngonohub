// lib/db.ts
import mysql from "mysql2/promise";
import fs from "fs";

function cfgHost(): string {
    return process.env.DB_HOST || process.env.TiDB_HOST || process.env.MYSQL_HOST || "127.0.0.1";
}

function cfgPort(): number {
    return Number(process.env.DB_PORT || process.env.TiDB_PORT || process.env.MYSQL_PORT || 3306);
}

function cfgUser(): string | undefined {
    return process.env.DB_USERNAME || process.env.TiDB_USER || process.env.MYSQL_USER;
}

function cfgPassword(): string | undefined {
    return process.env.DB_PASSWORD || process.env.TiDB_PASSWORD || process.env.MYSQL_PASSWORD;
}

function cfgDatabase(): string | undefined {
    return process.env.DB_DATABASE || process.env.TiDB_DATABASE || process.env.MYSQL_DATABASE;
}

function cfgSslCa(): string | undefined {
    return process.env.DB_SSL_CA || process.env.TiDB_SSL_CA;
}

function isTiDBCloud(): boolean {
    return !!(process.env.DB_HOST || process.env.TiDB_HOST || process.env.TiDB_DATABASE_URL);
}

let sslConfig: { ca?: Buffer; rejectUnauthorized: boolean } | undefined;
if (isTiDBCloud()) {
    try {
        sslConfig = {
            ca: fs.readFileSync(cfgSslCa() || "/etc/ssl/certs/ca-certificates.crt"),
            rejectUnauthorized: true,
        };
    } catch {
        sslConfig = { rejectUnauthorized: false };
    }
}

const pool = mysql.createPool({
    host: cfgHost(),
    port: cfgPort(),
    user: cfgUser(),
    password: cfgPassword(),
    database: cfgDatabase(),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    dateStrings: true,
    ...(sslConfig ? { ssl: sslConfig } : {}),
});

// Detect environment based on loaded env vars
function detectEnvironment(): string {
    if (isTiDBCloud()) return "PRODUCTION";
    const nodeEnv = process.env.NODE_ENV?.toLowerCase();
    if (nodeEnv === "production") return "PRODUCTION";
    if (nodeEnv === "development") return "DEVELOPMENT";

    // Fallback: check database name patterns
    const db = process.env.MYSQL_DATABASE || process.env.TiDB_DATABASE || "";
    if (db.includes("prod") || db.includes("live")) return "PRODUCTION";
    if (db.includes("dev") || db.includes("local") || db.includes("test")) return "DEVELOPMENT";

    // Check host
    const host = process.env.MYSQL_HOST || process.env.TiDB_HOST || "";
    if (host !== "127.0.0.1" && host !== "localhost") return "PRODUCTION";

    return "DEVELOPMENT";
}

// Test connection on startup
let connectionTested = false;
async function testConnection() {
    if (connectionTested) return;
    try {
        const [rows] = await pool.execute("SELECT 1 as test");
        const dbName = cfgDatabase();
        const host = cfgHost();
        const port = cfgPort();
        const env = detectEnvironment();
        const envIcon = env === "PRODUCTION" ? "🚀" : "🛠️";

        console.log("");
        console.log("┌─────────────────────────────────────────────────────────────┐");
        console.log(`│  ✅  MySQL Database Connected Successfully  ${envIcon} ${env.padEnd(10)}│`);
        console.log("├─────────────────────────────────────────────────────────────┤");
        console.log(`│  Environment: ${env}`.padEnd(57) + "│");
        console.log(`│  Host: ${host}:${port}`.padEnd(57) + "│");
        console.log(`│  Database: ${dbName}`.padEnd(57) + "│");
        console.log(`│  Connection Pool: 10 connections, waitForConnections: true │`);
        console.log("└─────────────────────────────────────────────────────────────┘");
        console.log("");
        connectionTested = true;
    } catch (error) {
        console.error("");
        console.error("┌─────────────────────────────────────────────────────────────┐");
        console.error("│  ❌  MySQL Database Connection Failed                       │");
        console.error("├─────────────────────────────────────────────────────────────┤");
        console.error(`│  Error: ${(error as Error).message}`.padEnd(57) + "│");
        console.error("└─────────────────────────────────────────────────────────────┘");
        console.error("");
    }
}

// Run connection test immediately
testConnection();

const requiredVars = ["MYSQL_USER", "MYSQL_PASSWORD", "MYSQL_DATABASE"];
for (const varName of requiredVars) {
    if (!process.env[varName] && !cfgUser()) {
        throw new Error(
            `${varName} is not defined in the environment variables.` +
            " Set MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD," +
            " MYSQL_DATABASE (or TiDB_* for production) in your .env files.",
        );
    }
}

function toSqlValue(val: unknown): any {
    if (Array.isArray(val)) {
        return JSON.stringify(val);
    }
    if (val !== undefined) {
        return val;
    }
    return null;
}

type SqlFunction = ((strings: TemplateStringsArray, ...values: unknown[]) => Promise<any[]>) & {
    query: (query: string, params?: any[]) => Promise<any[]>;
    end: () => Promise<void>;
};

const sql: SqlFunction = Object.assign(
    async function (strings: TemplateStringsArray, ...values: unknown[]): Promise<any[]> {
        const parts: string[] = [];
        const params: any[] = [];

        for (let i = 0; i < strings.length; i++) {
            parts.push(strings[i]);
            if (i < values.length) {
                parts.push("?");
                params.push(toSqlValue(values[i]));
            }
        }

        try {
            const [rows] = await pool.execute(parts.join(""), params);
            return rows as any[];
        } catch (error) {
            console.error("DB query error:", (error as Error).message);
            return [];
        }
    },
    {
        query: async function (query: string, params?: any[]): Promise<any[]> {
            let convertedQuery = query;
            if (params && params.length > 0) {
                for (let i = 100; i >= 1; i--) {
                    convertedQuery = convertedQuery.replace(new RegExp(`\\$${i}\\b`, "g"), "?");
                }
            }
            const convertedParams = (params || []).map(toSqlValue);
            try {
                const [rows] = await pool.execute(convertedQuery, convertedParams);
                return rows as any[];
            } catch (error) {
                console.error("DB query error:", (error as Error).message);
                return [];
            }
        },
        end: async function (): Promise<void> {
            await pool.end();
        },
    },
);

export { sql };
