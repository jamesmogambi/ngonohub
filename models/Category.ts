/*
import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
    },
    thumbnail: {
      type: String,
      // default: "https://iptn.m3pd.com/media/tn/207231_1.jpg"
    },
  },
  { timestamps: true }
);

const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);

// // Function to initialize default records
// const initializetCategoryCount = async () => {
//   const count = await Category.countDocuments();
//   if (count === 0) {
//     // ADD 100 CategoryS
//     const categories = Array.from({ length: 100 }, (_, i) => {
//       return {
//         name: "big-ass",
//         thumbnail: "https://iptn.m3pd.com/media/tn/207231_1.jpg",
//       };
//     });
//     await Category.insertMany(categories);
//     console.log("Default Categorys records inserted.");
//   }
// };

// // Call the function after model definition
// initializetCategoryCount().catch((err) =>
//   console.error("Error initializing Category:", err)
// );
export default Category;
*/
