/** Campaign details and section ids. Page copy lives in src/content/copy.ts. */

export const QUALIFY_SECTION_ID = "qualify";
export const BOOK_SECTION_ID = "book";
export const TREATMENTS_SECTION_ID = "treatments";
export const INSURANCE_SECTION_ID = "insurance";
export const HOW_SECTION_ID = "how-it-works";
export const FAQ_SECTION_ID = "faq";

export const SITE_NAME = "Headlight";
export const SITE_URL = "https://headlight.health";

/** Twilio tracking number. Use this on every Call CTA. */
export const PHONE = "(858) 369-1732";
export const PHONE_HREF = "tel:+18583691732";

export const SERVICE_STATES = [
  "Alaska",
  "California",
  "Colorado",
  "Oregon",
  "Texas",
  "Washington",
] as const;

export const FORM = {
  id: "UzcsG1IQhJ9vCM9eN9bS",
  name: "TMS: New Web Inquiry + Params",
  height: "980",
  iframeId: "inline-UzcsG1IQhJ9vCM9eN9bS",
} as const;

export const CALENDAR = {
  id: "0h0oLshEasMRZHHQJKcw",
  iframeId: "rdm0NaBYEkLm6QVG1mx0_1797879746664",
  src: "https://go.4tms.com/widget/booking/0h0oLshEasMRZHHQJKcw",
  title: "Book your free consultation",
} as const;
