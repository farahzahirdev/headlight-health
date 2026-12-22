"use client";

import { useState } from "react";
import { CallButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import { FAQ_SECTION_ID } from "@/lib/constants";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id={FAQ_SECTION_ID} className="faq" aria-labelledby="faq-heading">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <h2 id="faq-heading">Questions about eligibility, insurance, and what to expect</h2>
          <p>If you don’t see your question here, call and a care coordinator will help.</p>
          <CallButton />
        </div>
        <div className="faq-list">
          {PAGE.faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {item.q}
                  </button>
                </h3>
                <div
                  id={`faq-a-${index}`}
                  className="faq-answer"
                  role="region"
                  aria-labelledby={`faq-q-${index}`}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
