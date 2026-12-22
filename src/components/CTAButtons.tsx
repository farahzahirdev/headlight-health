import { ArrowIcon, PhoneIcon } from "@/components/Icons";
import { BOOK_SECTION_ID, PHONE, PHONE_HREF, QUALIFY_SECTION_ID } from "@/lib/constants";

type Variant = "coral" | "outline" | "white" | "ghost" | "ghost-light";

export function BookButton({
  variant = "coral",
  className = "",
  label = "Book Your Free Consultation",
  shortLabel,
}: {
  variant?: Variant;
  className?: string;
  label?: string;
  shortLabel?: string;
}) {
  return (
    <a href={`#${BOOK_SECTION_ID}`} className={`btn btn-${variant} ${className}`.trim()}>
      {shortLabel ? (
        <>
          <span className="only-wide">{label}</span>
          <span className="only-narrow">{shortLabel}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
      <ArrowIcon className="btn-arrow" />
    </a>
  );
}

export function QualifyButton({
  variant = "outline",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <a href={`#${QUALIFY_SECTION_ID}`} className={`btn btn-${variant} ${className}`.trim()}>
      <span>Find out if you Qualify</span>
    </a>
  );
}

export function CallButton({
  variant = "outline",
  className = "",
  showNumber = true,
}: {
  variant?: Variant;
  className?: string;
  showNumber?: boolean;
}) {
  return (
    <a href={PHONE_HREF} className={`btn btn-${variant} ${className}`.trim()}>
      <PhoneIcon className="btn-icon" />
      <span>{showNumber ? `Call ${PHONE}` : "Call"}</span>
    </a>
  );
}
