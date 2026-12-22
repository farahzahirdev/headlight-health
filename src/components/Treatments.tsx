import Image from "next/image";
import { CheckIcon } from "@/components/Icons";
import { PAGE } from "@/content/copy";
import { TREATMENTS_SECTION_ID } from "@/lib/constants";
import spravato from "../../public/images/spravato.jpg";
import tms from "../../public/images/tms-session.webp";

const photos = {
  spravato,
  tms,
} as const;

export default function Treatments() {
  return (
    <section id={TREATMENTS_SECTION_ID} className="treatments" aria-labelledby="treatments-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="treatments-heading">{PAGE.treatments.heading}</h2>
          <p>{PAGE.treatments.lead}</p>
        </div>
        <div className="treatment-list">
          {PAGE.treatments.items.map((item, index) => (
            <article key={item.id} className={`treatment-row${index % 2 === 1 ? " is-reverse" : ""}`}>
              <div className="treatment-photo">
                <Image
                  src={photos[item.id]}
                  alt={item.imageAlt}
                  fill
                  quality={90}
                  sizes="(min-width: 1101px) 42vw, 92vw"
                />
              </div>
              <div className="treatment-copy">
                <p className="kicker">{item.kicker}</p>
                <h3>{item.heading}</h3>
                <p>{item.body}</p>
                <ul className="check-list">
                  {item.points.map((point) => (
                    <li key={point}>
                      <CheckIcon className="check-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer">
                  Learn more about {item.id === "spravato" ? "Spravato" : "TMS"}
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="fine-print">
          Spravato® is a registered trademark of Johnson & Johnson. Deep TMS™ is a trademark of
          BrainsWay. Individual results vary. Treatment is offered only after a clinical evaluation.
        </p>
      </div>
    </section>
  );
}
