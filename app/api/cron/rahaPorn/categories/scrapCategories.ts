// "use server"

import { initBrightData } from "@/lib/brightData";
import { convertToHyphenated } from "@/lib/utils";
import Category from "@/models/Category";
import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeCategories(url: string) {
  if (!url) return;
  const { options } = initBrightData();
  try {
    // Fetch the categories page
    const response = await axios.get(url, options);
    const $ = cheerio.load(response.data);

    const categories: { name: string; thumbnail?: string }[] = []; // Array of category objects

    // Extract categories from the HTML structure
    $("article.thumb-block").each((index, element) => {
      const categoryName = $(element).find(" .cat-title").text().trim(); // Extract category name
      //   const firstWord = categoryName.split(" ")[0]; // Extract the first word of the category name

      if (categoryName) {
        const thumbnailURL = $(element).find(".post-thumbnail img").attr("src");
        categories.push({
          name: convertToHyphenated(categoryName), // Convert first word to hyphenated format
          thumbnail: thumbnailURL,
        });
      }
    });

    // Save all categories to the database
    const savedCategories = await Category.insertMany(categories, {
      ordered: false,
    });

    return savedCategories;
  } catch (error: any) {
    console.error("❌ Error scraping categories:", error);
    throw new Error(`Failed to scrape categories: ${error.message}`);
  }
}
