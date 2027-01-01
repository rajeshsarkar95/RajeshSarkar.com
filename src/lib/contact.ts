import { PERSONAL_PROFILE } from "@/data/profile";

export const WHATSAPP_URL = `https://wa.me/${PERSONAL_PROFILE.phone.e164.replace("+", "")}`;

export function createWhatsAppInquiryUrl(service?: string): string {
  const message = service
    ? `Hi Rajesh, I'd like to discuss a ${service} project.`
    : "Hi Rajesh, I'd like to discuss a software project.";
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
