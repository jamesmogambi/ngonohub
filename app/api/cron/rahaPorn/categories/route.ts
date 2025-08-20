import { connectToDB } from "@/lib/mongoose";
import { NextRequest, NextResponse } from "next/server";
import PageCount from "@/models/PageCount";
import { scrapeCategories } from "./scrapCategories";

export async function GET(request: NextRequest) {
  try {
    connectToDB();

    // scrap tags url
    const url = `https://www.rahaporn.com/black-porn-kenya-kutombana-sex-porn/`;

    const res = await scrapeCategories(url);

    // update the page count
    // const updatedDoc = await PageCount.findOneAndUpdate(
    //   { name: "categories" }, // Find by name
    //   { $inc: { page: 1 } }, // Increment `page` by 1
    //   { new: true, upsert: true } // Return updated doc, create if not found
    // );

    // return tags
    // console.log("------updated Tag Page count------", updatedDoc);

    return NextResponse.json({
      message: "Categories scraped successfully",
      tags: res,
    });
  } catch (error: any) {
    throw new Error(`Failed to get all videos: ${error.message}`);
  }
}
