import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/business";
import type { Dictionary } from "@/i18n/get-dictionary";
import { telHref, whatsappHref } from "@/lib/links";
import { ExtLink } from "./ext-link";

type ContactBandProps = {
  id: string;
  title: string;
  text: string;
  /** Pre-filled WhatsApp message. */
  message: string;
  common: Dictionary["common"];
};

/** Dark band with WhatsApp and call buttons that closes the inner pages. */
export function ContactBand({ id, title, text, message, common }: ContactBandProps) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container">
        <div className="cta-band">
          <div>
            <h2 id={id}>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-band__actions">
            <ExtLink href={whatsappHref(message)} newTabLabel={common.opensInNewTab} className="button button--gold">
              <MessageCircle size={18} aria-hidden="true" />
              {common.whatsapp}
            </ExtLink>
            <a href={telHref} className="button button--light">
              <Phone size={18} aria-hidden="true" />
              {business.phones.landline.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
