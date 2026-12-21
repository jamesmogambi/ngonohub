import { bulkUpdateVideoCategories } from "@/server-actions/video.action";
import { NextResponse } from "next/server";

export async function POST() {
    const result = await bulkUpdateVideoCategories();
    return NextResponse.json(result);
}