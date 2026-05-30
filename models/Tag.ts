/*
import mongoose from "mongoose";

const TagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

const Tag = mongoose.models.Tag || mongoose.model("Tag", TagSchema);

// // Function to initialize default records
// const initializetTagCount = async () => {
//   const count = await Tag.countDocuments();
//   if (count === 0) {
//     // ADD 100 TAGS
//     const tags = Array.from({ length: 100 }, (_, i) => {
//       return {
//         name: "african-porn",
//       };
//     });
//     await Tag.insertMany(tags);
//     console.log("Default Tags records inserted.");
//   }
// };

// // Call the function after model definition
// initializetTagCount().catch((err) =>
//   console.error("Error initializing Tag:", err)
// );
export default Tag;
*/
