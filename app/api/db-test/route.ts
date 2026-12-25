// app/api/db-test/route.ts
// Example API route demonstrating MongoDB connection (replaces MySQL).
import { ping } from "@/lib/mongodb";
import { getDatabase } from "@/lib/mongodb";
import { VIDEO_COLLECTION } from "@/lib/schemas";

export async function GET() {
  try {
    await ping();

    const db = (await getDatabase()) as any;
    const count = await db.collection(VIDEO_COLLECTION).countDocuments();

    return Response.json({
      success: true,
      message: "MongoDB connected",
      videoCount: count,
    });
  } catch (error) {
    console.error("Database query failed:", error);
    return Response.json(
      { success: false, error: "Database query failed" },
      { status: 500 },
    );
  }
}
