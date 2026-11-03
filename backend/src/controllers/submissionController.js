import { Submission } from "../models/Submission.js";
import { syncSubmissionToNotion } from "../services/notion.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

async function verifyTurnstile(token, remoteIp) {
  if (!process.env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const body = new URLSearchParams({
    secret: process.env.TURNSTILE_SECRET_KEY,
    response: token,
    ...(remoteIp ? { remoteip: remoteIp } : {}),
  });
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const result = await response.json();
  return result.success === true;
}

// POST /api/submit — Respondent submission (integrates with Notion & MongoDB)
export const submitForm = asyncHandler(async (req, res) => {
  const { formTitle, responses, turnstileToken } = req.body;
  if (!(await verifyTurnstile(turnstileToken, req.ip))) {
    return res.status(400).json({ success: false, error: "Spam verification failed. Please try again." });
  }

  const notionPageId = await syncSubmissionToNotion({ formTitle, responses }).catch((err) => {
    console.error("Notion sync failed:", err);
    return null;
  });

  const savedDoc = await new Submission({
    formTitle: formTitle || "Untitled Form",
    responses: responses || [],
    notionPageId,
  }).save();

  ok(res, { mongoId: savedDoc._id, notionId: notionPageId });
});
