/*
import mongoose from "mongoose";

const PageCountSchema = new mongoose.Schema(
  {
    name: String,
    page: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const PageCount =
  mongoose.models.PageCount || mongoose.model("PageCount", PageCountSchema);

// Function to initialize default records
const initializePageCount = async () => {
  const count = await PageCount.countDocuments();
  if (count === 0) {
    await PageCount.insertMany([
      { name: "videos", page: 0 },
      { name: "categories", page: 0 },
      { name: "tags", page: 0 },
      { name: "pornstars", page: 0 },
    ]);
    console.log("Default PageCount records inserted.");
  }
};

// Call the function after model definition
initializePageCount().catch((err) =>
  console.error("Error initializing PageCount:", err)
);

export default PageCount;
*/
