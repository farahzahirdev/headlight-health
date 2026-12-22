import { CheckIcon } from "@/components/Icons";
import LeadForm from "@/components/LeadForm";
import { PAGE } from "@/content/copy";
import { QUALIFY_SECTION_ID } from "@/lib/constants";

export default function Qualify() {
  return (
    <section id={QUALIFY_SECTION_ID} className="qualify" aria-labelledby="qualify-heading">
      <div className="wrap qualify-grid">
        <div className="qualify-copy">
          <h2 id="qualify-heading">{PAGE.qualify.heading}</h2>
          <p>{PAGE.qualify.lead}</p>
          <ul className="check-list">
            {PAGE.qualify.points.map((point) => (
              <li key={point}>
                <CheckIcon className="check-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="form-card">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
