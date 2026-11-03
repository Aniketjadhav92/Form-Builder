import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  formTitle: { type: String, default: "Untitled Form" },
  responses: { type: Array, default: [] },
  notionPageId: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

export const Submission = mongoose.model("Submission", submissionSchema);
