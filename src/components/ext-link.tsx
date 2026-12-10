import type { ReactNode } from "react";

/** A link that opens another site (WhatsApp, Google Maps) in a new tab and says so to screen readers. */
export function ExtLink({
  href,
  newTabLabel,
  className,
  children,
}: {
  href: string;
  newTabLabel: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {newTabLabel}</span>
    </a>
  );
}
