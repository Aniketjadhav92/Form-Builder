import * as formService from "../services/form.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const createDraft = asyncHandler(async (req, res) => ok(res, { formId: (await formService.createDraftForm(req.user.id))._id }, 201));
export const getForm = asyncHandler(async (req, res) => ok(res, { form: await formService.getFormById(req.params.id) }));
export const updateFormById = asyncHandler(async (req, res) => ok(res, { form: await formService.updateForm(req.params.id, req.user.id, req.body) }));
export const publishForm = asyncHandler(async (req, res) => ok(res, { ...(await formService.publishForm(req.user.id, req.body)), message: "Form published successfully!" }));
