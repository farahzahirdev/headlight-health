import { PAGE } from "@/content/copy";
import { INSURANCE_SECTION_ID } from "@/lib/constants";

export default function Insurance() {
  return (
    <section id={INSURANCE_SECTION_ID} className="insurance" aria-labelledby="insurance-heading">
      <div className="wrap insurance-inner">
        <div className="insurance-copy">
          <h2 id="insurance-heading">{PAGE.insurance.heading}</h2>
          <p>{PAGE.insurance.lead}</p>
        </div>
        <div className="copay-card">
          <p className="copay-value">~$30</p>
          <p className="copay-kicker">Average covered co-pay</p>
          <p>We verify benefits and handle the paperwork.</p>
        </div>
        <ul className="insurer-row" aria-label="Insurance partners">
          {PAGE.insurance.insurers.map((insurer) => (
            <li key={insurer.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={insurer.src} alt={insurer.name} />
            </li>
          ))}
        </ul>
        <p className="fine-print">{PAGE.insurance.note}</p>
      </div>
    </section>
  );
}
