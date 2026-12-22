"use client";

import { useEffect, useRef, useState } from "react";
import { CallButton } from "@/components/CTAButtons";
import { CALENDAR } from "@/lib/constants";
import { revealGhlIframe } from "@/lib/ghlEmbed";

const READY_HEIGHT = 420;

export default function BookingCalendar() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const check = () => {
      const height = iframe.getBoundingClientRect().height;
      const hidden = iframe.getAttribute("data-initial-iframe-hidden") === "true";
      const visible = getComputedStyle(iframe).visibility !== "hidden";
      if (!hidden && visible && height >= READY_HEIGHT) {
        revealGhlIframe(iframe);
        setReady(true);
        setFailed(false);
        return true;
      }
      return false;
    };

    const onLoad = () => {
      window.setTimeout(check, 400);
    };

    iframe.addEventListener("load", onLoad);
    const poll = window.setInterval(() => {
      if (check()) window.clearInterval(poll);
    }, 250);

    const failTimer = window.setTimeout(() => {
      if (!check()) setFailed(true);
    }, 3500);

    return () => {
      iframe.removeEventListener("load", onLoad);
      window.clearInterval(poll);
      window.clearTimeout(failTimer);
    };
  }, []);

  return (
    <div className="calendar-card">
      <iframe
        ref={iframeRef}
        src={CALENDAR.src}
        id={CALENDAR.iframeId}
        title={CALENDAR.title}
        allow="payment"
        scrolling="no"
        className={`calendar-frame${ready ? " is-ready" : ""}${failed ? " is-failed" : ""}`}
      />
      {failed && (
        <div className="calendar-empty">
          <p>The online calendar isn’t available right now. Call and we’ll book your free consultation with you.</p>
          <CallButton variant="coral" />
        </div>
      )}
      {!failed && (
        <>
          <p className="calendar-fallback">
            Prefer to talk it through? Call and we’ll book your free consultation with you.
          </p>
          <CallButton variant="coral" />
        </>
      )}
    </div>
  );
}
