"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { BookButton } from "@/components/CTAButtons";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/Icons";
import { PAGE } from "@/content/copy";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import logo from "../../public/images/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="wrap header-bar">
          <a href="#top" className="header-logo" aria-label="Headlight, top of page">
            <Image src={logo} alt="Headlight" sizes="200px" priority />
          </a>
          <nav className="header-nav" aria-label="Page sections">
            {PAGE.nav.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href={PHONE_HREF} className="header-phone" aria-label={`Call ${PHONE}`}>
              <PhoneIcon className="btn-icon" />
              <span>{PHONE}</span>
            </a>
            <BookButton className="btn-sm header-book" label="Book Consultation" shortLabel="Book" />
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon className="btn-icon" /> : <MenuIcon className="btn-icon" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
        <div
          id={menuId}
          className={`mobile-menu${open ? " is-open" : ""}`}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="mobile-menu-inner">
            <nav aria-label="Mobile">
              {PAGE.nav.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a href="#qualify" onClick={() => setOpen(false)}>
                Find out if you Qualify
              </a>
              <a href={PHONE_HREF}>Call {PHONE}</a>
            </nav>
          </div>
        </div>
      </header>
      <div
        className={`menu-backdrop${open ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </>
  );
}
