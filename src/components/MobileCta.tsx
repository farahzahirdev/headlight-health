import { BookButton, CallButton } from "@/components/CTAButtons";

export default function MobileCta() {
  return (
    <div className="mobile-cta">
      <CallButton className="btn-sm" showNumber={false} />
      <BookButton className="btn-sm" label="Book Consultation" />
    </div>
  );
}
