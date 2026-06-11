/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";
import { connectToDB } from "@/lib/mongoose";
import { formatSlugToTitle } from "@/lib/utils";
import Tag from "@/models/Tag";

export async function fetchTags(limit = 30) {
  try {
    await connectToDB();
    const tags = await Tag.find().limit(limit);

    const res = tags.map((tag) => {
      const slug = formatSlugToTitle(tag.name);
      return {
        ...tag,
        name: slug,
      };
    });
    return res;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return JSON.stringify({ error: "Failed to fetch categories" });
  }
}

*/
