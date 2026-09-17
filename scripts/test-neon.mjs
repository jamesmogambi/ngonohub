import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_mju1xcQ9KABJ@ep-bold-resonance-b4yf3q8a-pooler.c-6.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require";
const sql = neon(url);

async function main() {
    console.log("Test 1: sql tagged template");
    try {
        const r1 = await sql`SELECT COUNT(*)::int as count FROM categories`;
        console.log("  OK:", r1[0].count);
    } catch (e) {
        console.log("  FAIL:", e.message);
    }

    console.log("Test 2: sql.query() with parameters");
    try {
        const r2 = await sql.query(
            `SELECT * FROM categories LIMIT $1 OFFSET $2`,
            [10, 0],
        );
        console.log("  OK:", r2.length, "rows");
    } catch (e) {
        console.log("  FAIL:", e.message);
    }

    console.log("Test 3: sql.query() with ANY");
    try {
        const r3 = await sql.query(
            `SELECT COUNT(*)::int as count FROM videos WHERE $1 = ANY(categories) AND mux_status = 'ready'`,
            ["test"],
        );
        console.log("  OK:", r3[0].count);
    } catch (e) {
        console.log("  FAIL:", e.message);
    }
}

main();
