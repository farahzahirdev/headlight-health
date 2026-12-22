import Image from "next/image";
import { PHONE, PHONE_HREF, SITE_URL } from "@/lib/constants";
import logo from "../../public/images/logo.png";

const links = [
  { label: "Privacy Policy", href: `${SITE_URL}/privacy-policy/` },
  { label: "Terms of Service", href: `${SITE_URL}/terms-of-service/` },
  { label: "HIPAA Notice", href: "https://my.headlight.health/consents/hipaa-notice" },
  { label: "headlight.health", href: SITE_URL },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Image src={logo} alt="Headlight" sizes="180px" />
          <p>
            New patients: <a href={PHONE_HREF}>{PHONE}</a>
          </p>
        </div>
        <p className="footer-legal">
          This page is for general information and is not medical advice. Spravato® and TMS are
          available only after a clinical evaluation, and individual results vary. Average co-pay
          figures are estimates and depend on your plan. If you are in crisis or thinking about
          suicide, call or text <a href="tel:988">988</a>. If you are having a medical or mental
          health emergency, call 911 or go to your local ER.
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Headlight</span>
          <nav aria-label="Legal">
            {links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
