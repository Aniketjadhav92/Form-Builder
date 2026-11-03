import Template from "../models/Template.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok, fail } from "../utils/apiResponse.js";

const slugify = (value) => String(value || "template").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "template";

async function uniqueSlug(title, existingId) {
  const base = slugify(title);
  let slug = base;
  let count = 2;
  while (await Template.exists({ slug, ...(existingId ? { _id: { $ne: existingId } } : {}) })) slug = `${base}-${count++}`;
  return slug;
}

export const listPublicTemplates = asyncHandler(async (req, res) => {
  const templates = await Template.find({ status: "published" }).sort({ sortOrder: 1, createdAt: -1 }).select("-createdBy").lean();
  ok(res, { templates });
});

export const getPublicTemplate = asyncHandler(async (req, res) => {
  const template = await Template.findOne({ slug: req.params.slug, status: "published" }).select("-createdBy").lean();
  if (!template) return fail(res, "Template not found.", 404);
  await Template.updateOne({ _id: template._id }, { $inc: { downloads: 1 } });
  ok(res, { template });
});

export const listAdminTemplates = asyncHandler(async (req, res) => {
  const filter = req.query.status && ["draft", "published"].includes(req.query.status) ? { status: req.query.status } : {};
  const templates = await Template.find(filter).sort({ createdAt: -1 }).lean();
  ok(res, { templates });
});

export const createTemplate = asyncHandler(async (req, res) => {
  const { title, status = "draft", ...payload } = req.body;
  if (!title?.trim()) return fail(res, "Template title is required.", 400);
  const template = await Template.create({ ...payload, title: title.trim(), slug: await uniqueSlug(title), status, createdBy: req.currentUser._id });
  ok(res, { template }, 201);
});

export const updateTemplate = asyncHandler(async (req, res) => {
  const template = await Template.findById(req.params.id);
  if (!template) return fail(res, "Template not found.", 404);
  const { title, status, ...payload } = req.body;
  if (title && title !== template.title) {
    template.title = title.trim();
    template.slug = await uniqueSlug(title, template._id);
  }
  Object.assign(template, payload);
  if (status && ["draft", "published"].includes(status)) template.status = status;
  await template.save();
  ok(res, { template });
});

export const deleteTemplate = asyncHandler(async (req, res) => {
  const deleted = await Template.findByIdAndDelete(req.params.id);
  if (!deleted) return fail(res, "Template not found.", 404);
  ok(res, { message: "Template deleted." });
});
