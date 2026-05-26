// app/api/video/view/route.ts
import { NextRequest, NextResponse } from "next/server";
import { VideoService } from "@/lib/video-service";

export async function POST(req: NextRequest) {
  try {
    const { videoId } = await req.json();

    if (!videoId) {
      return NextResponse.json({ error: "Video ID required" }, { status: 400 });
    }

    await VideoService.incrementViews(videoId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating views:", error);
    return NextResponse.json(
      { error: "Failed to update views" },
      { status: 500 },
    );
  }
}
