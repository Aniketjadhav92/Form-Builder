import mongoose from "mongoose";

const templateSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    subtitle: { type: String, default: "", maxlength: 300 },
    description: { type: String, default: "", maxlength: 2000 },
    category: { type: String, default: "General", trim: true, index: true },
    creator: { type: String, default: "LoyaNox" },
    imageUrl: { type: String, default: "" },
    logoUrl: { type: String, default: "" },
    buttonText: { type: String, default: "Submit" },
    blocks: { type: [mongoose.Schema.Types.Mixed], default: [] },
    settings: { type: mongoose.Schema.Types.Mixed, default: {} },
    styles: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    downloads: { type: Number, default: 0, min: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

templateSchema.index({ title: "text", subtitle: "text", description: "text", category: "text" });

export default mongoose.models.Template || mongoose.model("Template", templateSchema);
