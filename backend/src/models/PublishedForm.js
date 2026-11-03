import mongoose from "mongoose";

const PublishedFormSchema = new mongoose.Schema({
  formId: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: String,
  blocks: Array,
  settings: Object,
  styles: Object,
  createdAt: { type: Date, default: Date.now },
});

export const PublishedForm =
  mongoose.models.PublishedForm || mongoose.model("PublishedForm", PublishedFormSchema);