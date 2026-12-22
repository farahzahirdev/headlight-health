import Image from "next/image";
import { BookButton, CallButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import { HOW_SECTION_ID } from "@/lib/constants";
import photo from "../../public/images/hero.jpg";

export default function HowItWorks() {
  return (
    <section id={HOW_SECTION_ID} className="how" aria-labelledby="how-heading">
      <div className="wrap how-grid">
        <div className="how-photo">
          <Image
            src={photo}
            alt="A Headlight patient smiling in a clinic"
            fill
            quality={90}
            sizes="(min-width: 1101px) 38vw, 92vw"
          />
        </div>
        <div>
          <h2 id="how-heading">{PAGE.how.heading}</h2>
          <p className="how-lead">{PAGE.how.lead}</p>
          <ol className="how-steps">
            {PAGE.how.steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-num" aria-hidden>
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="cta-row">
            <BookButton />
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  );
}
