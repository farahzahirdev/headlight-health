import { BookButton, CallButton, QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";

export default function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap final-inner">
        <h2 id="final-heading">{PAGE.final.heading}</h2>
        <p>{PAGE.final.lead}</p>
        <div className="cta-row">
          <BookButton />
          <CallButton />
        </div>
        <QualifyButton variant="ghost" />
      </div>
    </section>
  );
}
