import Image from "next/image";
import { PAGE } from "@/content/copy";
import photo from "../../public/images/comforting.webp";

export default function Testimonial() {
  return (
    <section className="proof" aria-labelledby="proof-heading">
      <div className="wrap proof-grid">
        <div className="proof-photo">
          <Image
            src={photo}
            alt="Two people holding hands in a supportive conversation"
            fill
            quality={90}
            sizes="(min-width: 1101px) 42vw, 92vw"
          />
        </div>
        <figure>
          <h2 id="proof-heading">{PAGE.proof.heading}</h2>
          <blockquote>
            <p>“{PAGE.proof.quote}”</p>
          </blockquote>
          <figcaption>
            <strong>{PAGE.proof.name}</strong>
            <span>{PAGE.proof.detail}</span>
          </figcaption>
          <p className="proof-support">{PAGE.proof.support}</p>
        </figure>
      </div>
    </section>
  );
}
