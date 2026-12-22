# Headlight Health landing page

Paid-ad landing page for Spravato® (esketamine) and BrainsWay Deep TMS™. Intake campaign for adults with treatment-resistant depression in Alaska, California, Colorado, Oregon, Texas, and Washington.

- `src/content/copy.ts`: page copy, CTAs, FAQs, form and calendar IDs.
- `src/lib/constants.ts`: Twilio tracking number and section IDs. Change the phone here and every Call CTA follows.

## CTAs

- Primary: Book Your Free Consultation (calendar)
- Primary: Call (858) 369-1732
- Secondary: Find out if you Qualify (form)

The inquiry form is live. The booking calendar ID from the brief currently returns 404 from GoHighLevel, so the page keeps the embed in place and shows a Call fallback until that calendar is published.

## Develop

```bash
npm install
npm run dev
npm run build
```
