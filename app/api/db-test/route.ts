// app/api/db-test/route.ts
// Example API route demonstrating how to import and use the MySQL SQL client.
import { sql } from "@/lib/db";

export async function GET() {
  try {
    // Run a simple query to verify the database connection.
    const result = await sql`SELECT NOW() AS current_time;`;

    return Response.json({
      success: true,
      currentTime: result[0]?.current_time ?? null,
    });
  } catch (error) {
    console.error("Database query failed:", error);
    return Response.json(
      { success: false, error: "Database query failed" },
      { status: 500 },
    );
  }
}