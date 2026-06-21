// app/api/clear-cache/route.ts
import { revalidateAllVideoCaches } from "@/server-actions/video.action";
import { NextResponse } from "next/server";

export async function POST() {
    await revalidateAllVideoCaches();
    return NextResponse.json({ message: "All caches cleared" });
}
