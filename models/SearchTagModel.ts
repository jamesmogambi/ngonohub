/*
// models/searchTag.ts
import mongoose from "mongoose";

const SearchTagSchema = new mongoose.Schema(
  {
    tag: { type: String, required: true, unique: true },
    count: { type: Number, default: 1 },
  },
  { timestamps: true }
);

const SearchTag =
  mongoose.models.SearchTag || mongoose.model("SearchTag", SearchTagSchema);
export default SearchTag;
*/
