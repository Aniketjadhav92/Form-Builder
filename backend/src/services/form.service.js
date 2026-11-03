import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import { Form } from "../models/Form.js";
import { PublishedForm } from "../models/PublishedForm.js";

const DEFAULT_SETTINGS = {
  collectEmail: true,
  limitOneResponse: false,
  syncToNotion: true,
  successMessage: "Your response has been successfully submitted."
};
const DEFAULT_STYLES = {
  theme: "Light",
  font: "Inter",
  background: "#ffffff",
  text: "#1c1917",
  accent: "#ff5500",
  buttonBgColor: "#ff5500",
  buttonTextColor: "#ffffff",
  pageWidth: "700px",
  baseFontSize: "16px",
  inputRadius: "12px",
  buttonRadius: "12px"
};

export async function createDraftForm(userId) {
  return new Form({ userId, title: "Untitled Form", blocks: [], settings: DEFAULT_SETTINGS, styles: DEFAULT_STYLES }).save();
}

export async function getFormById(id) {
  const published = await PublishedForm.findOne({ formId: String(id) }).lean();
  if (published) return published;
  if (!mongoose.isValidObjectId(id)) {
    const err = new Error("Form not found");
    err.status = 404;
    throw err;
  }
  const form = await Form.findById(id).lean();
  if (!form) {
    const err = new Error("Form not found");
    err.status = 404;
    throw err;
  }
  return form;
}

export async function updateForm(id, userId, payload) {
  if (!mongoose.isValidObjectId(id)) {
    const err = new Error("Form not found or access denied");
    err.status = 404;
    throw err;
  }
  const { title, blocks, settings, styles } = payload;
  const updatedForm = await Form.findOneAndUpdate(
    { _id: id, userId },
    { title, blocks, settings, styles },
    { new: true, runValidators: true }
  );
  if (!updatedForm) {
    const err = new Error("Form not found or access denied");
    err.status = 404;
    throw err;
  }
  return updatedForm;
}

export async function publishForm(userId, { formId, title, blocks, settings, styles }) {
  const targetId = formId ? String(formId) : randomUUID();
  if (formId && mongoose.isValidObjectId(formId)) {
    const owned = await Form.findOne({ _id: formId, userId });
    if (!owned) {
      const err = new Error("Form not found or access denied");
      err.status = 404;
      throw err;
    }
  }
  const existingPublished = await PublishedForm.findOne({ formId: targetId }).select("userId").lean();
  if (existingPublished && String(existingPublished.userId) !== String(userId)) {
    const err = new Error("Form not found or access denied");
    err.status = 403;
    throw err;
  }
  const savedForm = await PublishedForm.findOneAndUpdate(
    { formId: targetId },
    { userId, formId: targetId, title, blocks, settings, styles },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  return { formId: savedForm.formId, url: `/f/${savedForm.formId}` };
}
