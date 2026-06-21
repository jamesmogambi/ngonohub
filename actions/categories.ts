/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";
import { connectToDB, serializeMongoDocs } from "@/lib/mongoose";
import { formatSlugToTitle } from "@/lib/utils";
import Category from "@/models/Category";

export async function getAllCategories() {
  try {
    await connectToDB(); // Ensure DB is connected

    const count = await Category.countDocuments();
    console.log(`Total categories: ${count}`);

    const res = await Category.find({}).lean();

    const categories = serializeMongoDocs(res);
    console.log("fetched categories---", categories);

    return categories;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
}



export async function fetchCategories() {
  try {
    await connectToDB();
    const categories = await Category.find({}).lean();

    console.log("fetched categories", categories);
    // Only return serializable fields
    return categories.map((cat) => ({
      name: cat.name,
      thumbnail: cat.thumbnail || "",
      // If you need _id, convert to string:
      id: cat._id?.toString(),
    }));

    // return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return JSON.stringify({ error: "Failed to fetch categories" });
  }
}

export async function searchCategories(query: string) {
  try {
    if (!query) return [];

    await connectToDB();

    const results = await Category.find({
      title: { $regex: query, $options: "i" }, // Case-insensitive search
    })
      .limit(10)
      .lean();

    return results;
    // return JSON.stringify(results);
  } catch (error) {
    console.error("Search error:", error);
    return JSON.stringify({ error: "Failed to fetch search results" });
  }
}

*/
