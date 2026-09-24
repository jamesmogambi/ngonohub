import mysql from "mysql2/promise";
import { readFileSync } from "fs";

const env = {};
const envContent = readFileSync(".env.local", "utf-8");
for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
        const [key, ...valParts] = trimmed.split("=");
        env[key.trim()] = valParts.join("=").trim();
    }
}

const pool = mysql.createPool({
    host: env.MYSQL_HOST || process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(env.MYSQL_PORT || process.env.MYSQL_PORT || 3306),
    user: env.MYSQL_USER || process.env.MYSQL_USER,
    password: env.MYSQL_PASSWORD || process.env.MYSQL_PASSWORD,
    database: env.MYSQL_DATABASE || process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    dateStrings: true,
});

function toSqlValue(val) {
    if (Array.isArray(val)) return JSON.stringify(val);
    if (val !== undefined) return val;
    return null;
}

async function sql(strings, ...values) {
    const parts = [];
    const params = [];
    for (let i = 0; i < strings.length; i++) {
        parts.push(strings[i]);
        if (i < values.length) {
            parts.push("?");
            params.push(toSqlValue(values[i]));
        }
    }
    const [rows] = await pool.execute(parts.join(""), params);
    return rows;
}

sql.query = async function (query, params) {
    let convertedQuery = query;
    if (params && params.length > 0) {
        for (let i = 100; i >= 1; i--) {
            convertedQuery = convertedQuery.replace(new RegExp(`\\$${i}\\b`, "g"), "?");
        }
    }
    const convertedParams = (params || []).map(toSqlValue);
    const [rows] = await pool.execute(convertedQuery, convertedParams);
    return rows;
};

try {
    const rows = await sql`SELECT 1 as result`;
    console.log("Tagged template OK:", JSON.stringify(rows));

    const count = await sql`SELECT COUNT(*) as count FROM videos`;
    console.log("Video count:", rows[0]?.count || count[0]?.count);

    const paramResult = await sql.query("SELECT ? as val, NOW() as now_val", ["test_value"]);
    console.log("Parameterized query:", JSON.stringify(paramResult));

    const jsonTest = await sql`SELECT JSON_ARRAY_APPEND('[]', '$', ?) as arr`, "user123"];
    console.log("JSON_ARRAY_APPEND:", JSON.stringify(jsonTest));

    const removeTest = await sql.query(
        "SELECT JSON_REMOVE(JSON_ARRAY('a','b','c'), JSON_UNQUOTE(JSON_SEARCH(JSON_ARRAY('a','b','c'), 'one', ?))) as removed",
        ["b"]
    );
    console.log("JSON_REMOVE test:", JSON.stringify(removeTest));

    const containsTest = await sql.query(
        "SELECT JSON_CONTAINS(JSON_ARRAY('African','Kenyan'), CAST(? AS JSON)) as found",
        [JSON.stringify("African")]
    );
    console.log("JSON_CONTAINS test:", JSON.stringify(containsTest));

    await pool.end();
    console.log("All tests passed!");
} catch (err) {
    console.error("Test failed:", err.message);
    await pool.end();
    process.exit(1);
}
