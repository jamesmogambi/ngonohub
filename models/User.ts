/*
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    uid: {
      type: String,
      required: true,
      unique: true, // Ensures each user has a unique Clerk UID
    },
    username: {
      type: String,
      required: true,
    },
    dateOfBirth: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ["MAN", "FEMALE", "SHEMALE"],
    },
    country: {
      type: String,
    },
    city: {
      type: String,
    },
    relationship: {
      type: String,
      enum: ["SINGLE", "MARRIED", "OPEN"],
    },
    sexualOrientation: {
      type: String,
      enum: ["HETERO", "GAY", "LESBIAN", "BISEXUAL"],
    },
    website: {
      type: String,
      // validate: {
      //   validator: function (v: string) {
      //     return /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,6})([/\w.-]*)*\/?$/.test(
      //       v
      //     );
      //   },
      //   message: "Invalid URL format",
      // },
    },
    education: {
      type: String,
    },
    about: {
      type: String,
    },
  },
  { timestamps: true } // Adds createdAt and updatedAt timestamps
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;
*/
