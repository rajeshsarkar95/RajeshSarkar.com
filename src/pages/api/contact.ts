import type { NextApiRequest, NextApiResponse } from "next";
import { getMongoClient } from "@/lib/mongodb";
import { SERVICE_OPTIONS } from "@/data/service-options";
import type { ContactForm } from "@/types";

const MAX_MESSAGE_LENGTH = 4000;
const MIN_MESSAGE_LENGTH = 10;
const MAX_SUBJECT_LENGTH = 160;
const MIN_SUBJECT_LENGTH = 3;

type Submission = ContactForm & {
  createdAt: Date;
  whatsappStatus: "sent" | "failed";
};

type ApiResponse =
  | { success: true; whatsappStatus: "sent" | "failed"}
  | { success: false; error: string };

function isContactForm(
  value: unknown
): value is ContactForm & { website?: string } {
  if (!value || typeof value !== "object") return false;

  const form = value as Record<string, unknown>;
  return (
    typeof form.name === "string" &&
    typeof form.email === "string" &&
    typeof form.company === "string" &&
    typeof form.subject === "string" &&
    typeof form.service === "string" &&
    typeof form.message === "string" &&
    typeof form.budget === "string" &&
    typeof form.timeline === "string" &&
    (form.website === undefined || typeof form.website === "string")
  );
}

function validate(form: ContactForm) {
  const name = form.name.trim();
  const email = form.email.trim();
  const company = form.company.trim();
  const subject = form.subject.trim();
  const service = form.service.trim();
  const message = form.message.trim();
  const budget = form.budget.trim();
  const timeline = form.timeline.trim();

  return (
    name.length >= 2 &&
    name.length <= 100 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    email.length <= 254 &&
    subject.length >= MIN_SUBJECT_LENGTH &&
    subject.length <= MAX_SUBJECT_LENGTH &&
    SERVICE_OPTIONS.includes(service) &&
    company.length <= 120 &&
    budget.length <= 80 &&
    timeline.length <= 100 &&
    message.length >= MIN_MESSAGE_LENGTH &&
    message.length <= MAX_MESSAGE_LENGTH
  );
}

async function sendWhatsAppNotification(form: ContactForm) {
  const accessToken = process.env.WA_ACCESS_TOKEN;
  const phoneNumberId = process.env.WA_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    console.error("WhatsApp notification is not configured.");
    return false;
  }

  const recipient = process.env.WA_RECIPIENT_NUMBER?.replace(/^\+/, "");
  if (!recipient || !/^\d{8,15}$/.test(recipient)) {
    console.error("WhatsApp recipient number is missing or invalid.");
    return false;
  }

  const text = [
    "New project inquiry",
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Company: ${form.company.trim() || "Not provided"}`,
    `Subject: ${form.subject.trim()}`,
    `Service: ${form.service.trim()}`,
    `Budget: ${form.budget.trim() || "Not provided"}`,
    `Timeline: ${form.timeline.trim() || "Not provided"}`,
    `Message: ${form.message.trim()}`,
  ].join("\n");

  try {
    const response = await fetch(
      `https://graph.facebook.com/v27.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: recipient,
          type: "text",
          text: { body: text },
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!response.ok) {
      console.error(`WhatsApp notification failed with status ${response.status}.`);
      return false;
    }
    return true;
  } catch (error) {
    console.error("WhatsApp notification request failed.", error);
    return false;
  }
}
export const config = {
  api: {
    bodyParser: {
      sizeLimit: "16kb",
    },
  },
};
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res
      .status(405)
      .json({ success: false, error: "Method Not Allowed" });
  }

  if (!isContactForm(req.body) || req.body.website?.trim()) {
    return res.status(400).json({ success: false, error: "Invalid form submission." });
  }

  const form: ContactForm = {
    name: req.body.name.trim(),
    email: req.body.email.trim(),
    company: req.body.company.trim(),
    subject: req.body.subject.trim(),
    service: req.body.service.trim(),
    message: req.body.message.trim(),
    budget: req.body.budget.trim(),
    timeline: req.body.timeline.trim(),
  };
  if (!validate(form)) {
    return res.status(400).json({ success: false, error: "Please check the submitted fields." });
  }
  try {
    const client = await getMongoClient();
    const database = client.db(process.env.MONGODB_DB || "portfolio");
    const submissions = database.collection<Submission>("contact-submissions");
    const inserted = await submissions.insertOne({
      ...form,
      createdAt: new Date(),
      whatsappStatus: "failed",
    });
    const whatsappStatus = (await sendWhatsAppNotification(form)) ? "sent" : "failed";
    try {
      await submissions.updateOne(
        { _id: inserted.insertedId},
        { $set: { whatsappStatus }}
      );
    } catch (error) {
      console.error("Failed to update WhatsApp notification status.", error);
    }
    return res.status(201).json({
      success: true,
      whatsappStatus,
    });
  } catch (error) {
    console.error("Failed to save contact form submission.", error);
    return res.status(500).json({ success: false, error: "Unable to save your message. Please try again later." });
  }
}