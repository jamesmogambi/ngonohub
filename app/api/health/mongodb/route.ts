// app/api/health/mongodb/route.ts
// MongoDB health check. Pings the database and reports success or failure.
// Error details and the connection string are never exposed to the client.
import { ping } from "@/lib/mongodb";

export async function GET() {
    try {
        await ping();

        return Response.json(
            {
                status: "ok",
                service: "mongodb",
            },
            { status: 200 },
        );
    } catch {
        // Do not leak error details or the connection string to the client.
        return Response.json(
            {
                status: "error",
                service: "mongodb",
            },
            { status: 500 },
        );
    }
}
