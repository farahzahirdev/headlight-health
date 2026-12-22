import BookingCalendar from "@/components/BookingCalendar";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import { BOOK_SECTION_ID, PHONE, SERVICE_STATES } from "@/lib/constants";

export default function BookSection() {
  return (
    <section id={BOOK_SECTION_ID} className="book" aria-labelledby="book-heading">
      <div className="wrap book-grid">
        <div className="book-copy">
          <h2 id="book-heading">{PAGE.book.heading}</h2>
          <p>{PAGE.book.lead}</p>
          <div className="cta-row">
            <CallButton variant="coral" />
          </div>
          <QualifyButton variant="ghost" />
          <p className="book-meta">
            Call {PHONE}
            <br />
            Serving {SERVICE_STATES.join(" · ")}
          </p>
        </div>
        <BookingCalendar />
      </div>
    </section>
  );
}
