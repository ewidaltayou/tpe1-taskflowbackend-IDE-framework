import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxLength: 100,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["A faire", "En cours", "Termine"],
      default: "A faire",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);