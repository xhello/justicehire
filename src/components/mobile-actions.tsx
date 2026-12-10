import { MessageCircle, Navigation, Phone } from "lucide-react";
import { business } from "@/data/business";
import type { Dictionary } from "@/i18n/get-dictionary";
import { telHref, whatsappHref } from "@/lib/links";

/** Always-visible WhatsApp / call / directions buttons on phones. */
export function MobileActions({ common }: { common: Dictionary["common"] }) {
  return (
    <nav className="mobile-actions" aria-label={common.quickContact}>
      <a
        className="mobile-actions__item mobile-actions__item--primary"
        href={whatsappHref(common.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>{common.whatsapp}</span>
        <span className="sr-only"> {common.opensInNewTab}</span>
      </a>
      <a className="mobile-actions__item" href={telHref}>
        <Phone size={20} aria-hidden="true" />
        <span>{common.call}</span>
      </a>
      <a className="mobile-actions__item" href={business.mapUrl} target="_blank" rel="noopener noreferrer">
        <Navigation size={20} aria-hidden="true" />
        <span>{common.directions}</span>
        <span className="sr-only"> {common.opensInNewTab}</span>
      </a>
    </nav>
  );
}
