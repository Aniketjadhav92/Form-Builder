import { notion, notionConfigured } from "../config/notion.js";

export async function syncSubmissionToNotion({ formTitle, responses }) {
  if (!notionConfigured()) return null;

  const notionProperties = {
    Name: { title: [{ text: { content: formTitle || "Untitled Form" } }] },
  };

  if (Array.isArray(responses)) {
    responses.forEach((resp, idx) => {
      if (idx === 0 && resp.label) {
        notionProperties.Name = { title: [{ text: { content: resp.value || "Untitled" } }] };
      }
    });
  }

  const notionResponse = await notion.pages.create({
    parent: { database_id: process.env.NOTION_DATABASE_ID },
    properties: notionProperties,
  });

  return notionResponse.id;
}
