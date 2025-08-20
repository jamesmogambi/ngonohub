// "use server"

import { initBrightData } from "@/lib/brightData";
import { convertToHyphenated } from "@/lib/utils";
import Tag from "@/models/Tag";
import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeTags(url: string) {
  if (!url) return;
  const { options } = initBrightData();
  try {
    // Fetch the tags page
    const response = await axios.get(url, options);
    const $ = cheerio.load(response.data);

    const tags: { name: string }[] = []; // Change to an array of objects
    $("main .tag-cloud-link").each((index, element) => {
      const tagText = $(element).text().trim();
      console.log("tag", tagText);
      tags.push({ name: convertToHyphenated(tagText) }); // Convert to object
    });

    // Save all tags to the database
    const savedTags = await Tag.insertMany(tags);

    return savedTags;
  } catch (error: any) {
    console.log(error);
    throw new Error(`Failed to get all videos: ${error.message}`);
  }
}
