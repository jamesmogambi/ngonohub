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
    // 1. Basic tagged template query
    const rows = await sql`SELECT 1 as result`;
    console.log("1. Tagged template OK:", JSON.stringify(rows));

    // 2. Count videos
    const count = await sql`SELECT COUNT(*) as count FROM videos`;
    console.log("2. Video count:", count[0].count);

    // 3. sql.query() with $N placeholders (converted to ?)
    const paramResult = await sql.query("SELECT ? as val, NOW() as now_val", ["test_value"]);
    console.log("3. Parameterized query:", JSON.stringify(paramResult));

    // 4. JSON_CONTAINS with $N → ? conversion
    const containsTest = await sql.query(
        "SELECT JSON_CONTAINS(categories, $1) as found FROM videos WHERE mux_status = 'ready' LIMIT 1",
        [JSON.stringify("African")]
    );
    console.log("4. JSON_CONTAINS ($1→?):", JSON.stringify(containsTest));

    // 5. JSON_ARRAY_APPEND
    const appendTest = await sql.query(
        "SELECT JSON_ARRAY_APPEND(CAST(? AS JSON), '$', ?) as result",
        ["[]", "user123"]
    );
    console.log("5. JSON_ARRAY_APPEND:", JSON.stringify(appendTest));

    // 6. JSON_REMOVE + JSON_SEARCH
    const removeTest = await sql.query(
        "SELECT JSON_REMOVE(JSON_ARRAY('a','b','c'), JSON_UNQUOTE(JSON_SEARCH(JSON_ARRAY('a','b','c'), 'one', ?))) as result",
        ["b"]
    );
    console.log("6. JSON_REMOVE:", JSON.stringify(removeTest));

    // 7. Array value via tagged template (auto JSON-stringified)
    const insertTest = await sql`INSERT INTO search_terms (id, term, normalized_term, count) VALUES (${crypto.randomUUID()}, ${"test_term"}, ${"test_term"}, 1)`;
    console.log("7. Insert with tagged template OK");

    // 8. ON DUPLICATE KEY UPDATE
    const upsertResult = await sql`
        INSERT INTO search_terms (id, term, normalized_term, count, last_searched_at)
        VALUES (${"test_term"}, ${"test_term"}, ${"test_term"}, 1, NOW())
        ON DUPLICATE KEY UPDATE count = count + 1, last_searched_at = NOW()
    `;
    console.log("8. Upsert with ON DUPLICATE KEY UPDATE OK");

    // 9. Verify upsert worked
    const verifyUpsert = await sql`SELECT count FROM search_terms WHERE id = ${"test_term"}`;
    console.log("9. Upsert result:", JSON.stringify(verifyUpsert));

    // 10. Full table list
    const tables = await sql.query("SELECT TABLE_NAME as name FROM information_schema.tables WHERE table_schema = ?", [env.MYSQL_DATABASE]);
    console.log("10. Tables:", tables.map(t => t.name).join(", "));

    // Cleanup
    await sql`DELETE FROM search_terms WHERE id = ${"test_term"} OR term = ${"test_term"}`;

    await pool.end();
    console.log("\nAll MySQL tests passed!");
} catch (err) {
    console.error("Test failed:", err.message);
    await pool.end();
    process.exit(1);
}
