import { convertToHyphenated } from "@/lib/utils";
import PageCount from "@/models/PageCount";
import Video from "@/models/Video";
import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeVideoDetails(videos: any[]) {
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
    const scrapedVideos = await Promise.any(
      videos.map(async (currentVideo) => {
        console.log(convertToHyphenated(currentVideo.title));

        const url = `https://www.rahaporn.com/${convertToHyphenated(
          currentVideo.title
        )}/`;
        // Fetch the video page
        const response = await axios.get(url, options);
        const $ = cheerio.load(response.data);

        const tags: any = [];
        $(".tags-list a").each((index, element) => {
          const tag = $(element).text().trim();
          tags.push(convertToHyphenated(tag));
        });

        // // Extract likes and dislikes
        const likes = $(".fa-thumbs-up + span").text().replace(/\D/g, "");
        const dislikes = $(".fa-thumbs-down + span").text().replace(/\D/g, "");

        const categories = [];
        // extract category
        const category = $("#breadcrumbs a").eq(1).text();
        categories.push(category);

        const newVideo = {
          ...currentVideo,
          likes,
          dislikes,
          categories,
          tags,
        };

        return newVideo;
      })
    );

    console.log("update dtechnical skills");

    // Save all categories to the database
    const savedVideos = await Video.insertMany(scrapedVideos);

    return savedVideos;
  } catch (error: any) {
    console.log(error);

    throw new Error(`Failed to get  video details: ${error.message}`);
  }
}
