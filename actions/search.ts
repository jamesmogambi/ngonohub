/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";

import { connectToDB, serializeMongoDocs } from "@/lib/mongoose";
import SearchTag from "@/models/SearchTagModel";
import Video from "@/models/Video";
import Fuse from "fuse.js";

export async function trackSearchTag(tag: string) {
  if (!tag || tag.trim() === "") return;

  const res = await SearchTag.findOneAndUpdate(
    { tag: tag.toLowerCase() },
    { $inc: { count: 1 } },
    { upsert: true, new: true }
  );
  //   console.log("saved search tag----", res);
}

export async function searchVideosFuzzy({
  query,
  page = 1,
  limit = 10,
}: {
  query: string;
  page?: number;
  limit?: number;
}) {
  await connectToDB();
  const allVideos = await Video.find({}).lean();
  await trackSearchTag(query);

  const fuse = new Fuse(allVideos, {
    keys: ["title", "tags", "categories", ["actors"]],
    threshold: 0.4,
  });

  const results = query ? fuse.search(query).map((r) => r.item) : allVideos;

  const total = results.length;
  const totalPages = Math.ceil(total / limit);
  const paginated = results.slice((page - 1) * limit, page * limit);

  return {
    data: paginated,
    meta: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}

export async function getTopSearchTags(limit = 30) {
  const res = await SearchTag.find({}).sort({ count: -1 }).limit(limit).lean();

  const safeData = serializeMongoDocs(res);

  return safeData;
}

*/
