import Image from "next/image";
import { BookButton, CallButton, QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import hero from "../../public/images/hero-calm.jpg";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={hero}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="hero-img"
        />
        <span className="hero-overlay" />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">{PAGE.hero.eyebrow}</p>
          <h1 id="hero-heading">{PAGE.hero.heading}</h1>
          <p className="hero-lead">{PAGE.hero.lead}</p>
          <div className="cta-row">
            <BookButton />
            <CallButton variant="white" />
          </div>
          <div className="hero-secondary">
            <QualifyButton variant="ghost-light" />
          </div>
          <p className="hero-note">{PAGE.hero.note}</p>
        </div>
      </div>
    </section>
  );
}
