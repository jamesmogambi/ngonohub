import { connectToDB } from "@/lib/mongoose";
import { NextRequest, NextResponse } from "next/server";
import PageCount from "@/models/PageCount";
import { scrapeTags } from "./scrapTags";

export async function GET(request: NextRequest) {
  try {
    connectToDB();

    // scrap tags url
    const url = `https://www.rahaporn.com/tags/`;

    const res = await scrapeTags(url);

    // // update the page count
    // const updatedDoc = await PageCount.findOneAndUpdate(
    //   { name: "tags" }, // Find by name
    //   { $inc: { page: 1 } }, // Increment `page` by 1
    //   { new: true, upsert: true } // Return updated doc, create if not found
    // );

    // // return tags
    // console.log("------updated Tag Page count------", updatedDoc);

    return NextResponse.json({
      message: "Tags scraped successfully",
      tags: res,
    });
  } catch (error: any) {
    throw new Error(`Failed to get all videos: ${error.message}`);
  }
}
