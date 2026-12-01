import mongoose from "mongoose";

// მესამე რესურსი (ჩემი არჩევანი): დავალებები (to-do სია)
const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "სათაური აუცილებელია"], trim: true },
    done: { type: Boolean, default: false },
    priority: {
      type: String,
      enum: { values: ["low", "medium", "high"], message: "priority უნდა იყოს: low, medium ან high" },
      default: "medium",
    },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
