// lib/db.ts
import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    dateStrings: true,
});

const requiredVars = ["MYSQL_USER", "MYSQL_PASSWORD", "MYSQL_DATABASE"];
for (const varName of requiredVars) {
    if (!process.env[varName]) {
        throw new Error(
            `${varName} is not defined in the environment variables.` +
            " Set MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD," +
            " MYSQL_DATABASE (and optionally MYSQL_DATABASE_URL) in your .env files.",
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

        const [rows] = await pool.execute(parts.join(""), params);
        return rows as any[];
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
            const [rows] = await pool.execute(convertedQuery, convertedParams);
            return rows as any[];
        },
        end: async function (): Promise<void> {
            await pool.end();
        },
    },
);

export { sql };
