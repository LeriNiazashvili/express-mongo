import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "სახელი აუცილებელია"], trim: true },
    email: {
      type: String,
      required: [true, "ელფოსტა აუცილებელია"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    github: { type: String, trim: true },
    role: { type: String, trim: true },
    skills: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
