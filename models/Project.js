import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "სათაური აუცილებელია"], trim: true },
    description: { type: String, trim: true },
    technologies: { type: [String], default: [] },
    url: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
