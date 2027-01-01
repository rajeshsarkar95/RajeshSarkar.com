export const WHATSAPP_URL = "https://wa.me/919568755984";

export function createWhatsAppInquiryUrl(service?: string): string {
  const message = service
    ? `Hi Rajesh, I'd like to discuss a ${service} project.`
    : "Hi Rajesh, I'd like to discuss a software project.";
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
