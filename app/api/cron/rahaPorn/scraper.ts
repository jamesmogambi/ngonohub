// "use server"

import { convertToHyphenated } from "@/lib/utils";
import axios from "axios";
import * as cheerio from "cheerio";
import { scrapeVideoDetails } from "./scrapeVideoDetails";

export async function scrapeVideos(url: string) {
  if (!url) return;

  // BrightData proxy configuration
  const username = String(process.env.BRIGHT_DATA_USERNAME);
  const password = String(process.env.BRIGHT_DATA_PASSWORD);
  const port = 33335;
  const session_id = (1000000 * Math.random()) | 0;
  const options = {
    auth: {
      username: `${username}-session-${session_id}`,
      password,
    },
    host: "brd.superproxy.io",
    port,
    rejectUnauthorized: false,
  };

  try {
    // Fetch the videos page
    const response = await axios.get(url, options);
    const $ = cheerio.load(response.data);

    const videos: any = [];

    $("article.loop-video").each((i, el) => {
      const title = $(el).find("header.entry-header span").text().trim();
      const videoUrl = `https://cdn.rahaporn.com/Rahaporn/${title}.mp4`;
      const thumbnail = $(el)
        .find(".post-thumbnail-container img")
        .attr("data-src");
      const views = $(el).find("span.views").text().replace(/\D/g, ""); // Extract numbers
      const duration = $(el).find("span.duration").text().trim();
      const rating = $(el)
        .find(".rating-bar span")
        .text()
        .replace("%", "")
        .trim();
      const videoId = $(el).attr("data-post-id");
      // const tags = $(el).attr("class").split(" ").filter(cls => cls.startsWith("tag-")).map(tag => tag.replace("tag-", ""));
      videos.push({
        title,
        videoUrl,
        thumbnail,
        views,
        duration,
        rating,
        videoId,
      });
    });

    return videos;
  } catch (error: any) {
    console.log(error);
    throw new Error(`Failed to get all videos: ${error.message}`);
  }
}
