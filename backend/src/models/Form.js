import mongoose from "mongoose";

const FormSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  blocks: Array,
  settings: Object,
  styles: Object,
  createdAt: { type: Date, default: Date.now },
});

export const Form = mongoose.models.Form || mongoose.model("Form", FormSchema);
