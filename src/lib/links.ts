import { business } from "@/data/business";

export function whatsappHref(message: string): string {
  return `https://wa.me/${business.phones.mobile.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${business.phones.landline.tel}`;
export const mobileTelHref = `tel:${business.phones.mobile.tel}`;
export const mailHref = `mailto:${business.email}`;
