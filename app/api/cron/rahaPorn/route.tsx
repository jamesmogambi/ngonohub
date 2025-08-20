import { connectToDB } from "@/lib/mongoose";
import { NextRequest, NextResponse } from "next/server";
import { scrapeVideos } from "./scraper";
import { scrapeVideoDetails } from "./scrapeVideoDetails";
import Video from "@/models/Video";
import PageCount from "@/models/PageCount";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  // const query = searchParams.get("page");
  try {
    connectToDB();

    //    TODO: // get page number
    const collection = await PageCount.findOne({
      name: "videos",
    });

    console.log("collection", collection);

    // if (!collection) return;
    const page = collection.page + 1;
    // scrap videos
    const url = `https://www.rahaporn.com/tag/african-fuck/page/${page}`;

    const res = await scrapeVideos(url);

    // update the page count
    const updatedDoc = await PageCount.findOneAndUpdate(
      { name: "videos" }, // Find by name
      { $inc: { page: 1 } }, // Increment `page` by 1
      { new: true, upsert: true } // Return updated doc, create if not found
    );

    // get each video detail
    const videos = await scrapeVideoDetails(res);

    // return videos
    console.log("------updated Videos------", res);

    return NextResponse.json({
      message: "Videos scraped successfully",
      videos: res,
    });
  } catch (error: any) {
    throw new Error(`Failed to get all videos: ${error.message}`);
  }
}
