"use client";

import { useEffect, useRef } from "react";
import { FORM } from "@/lib/constants";
import { mountAndBindGhlForm, unmountGhlEmbed } from "@/lib/ghlEmbed";

const FORM_MIN_HEIGHT = "980px";

export default function LeadForm() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const unbind = mountAndBindGhlForm(host, {
      id: FORM.id,
      name: FORM.name,
      height: FORM.height,
      iframeId: FORM.iframeId,
      minHeight: FORM_MIN_HEIGHT,
      borderRadius: "16px",
    });

    return () => {
      unbind();
      unmountGhlEmbed(host);
    };
  }, []);

  return <div ref={hostRef} className="embed-host" style={{ minHeight: FORM_MIN_HEIGHT }} />;
}
