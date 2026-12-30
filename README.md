# Adarsh Lawania — Web Studio

A professional website for a web-design service based in Sikandra, Agra.
Visitors type their business name and instantly see it in a live phone preview
(Restaurant / Coaching / Salon), explore three working demo websites, check
pricing, and reach out on WhatsApp.

## Pages

| Page | What it is |
|---|---|
| `/` (`index.html`) | Main site — live preview hero, benefits, QR card, industries, samples, what's included, pricing, process, about, promises, FAQ, contact form |
| `/demo/restaurant` | Demo restaurant — interactive menu, order builder to WhatsApp, specials, gallery, hours & directions |
| `/demo/coaching` | Demo coaching institute — courses & fees, batch timings, teachers, free demo-class form |
| `/demo/salon` | Demo salon — services & rates, offers, portfolio photos, appointment form |

## Run locally

No build step or installs needed. Serve the folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly in a browser also works.

## Deploy (Vercel or Cloudflare Pages)

- **Vercel:** Import this repository. Framework: **Other**. Leave the build
  command empty and the output directory as `.` (root). `vercel.json`
  (`cleanUrls`) is already included, so `/demo/restaurant` style links work.
- **Cloudflare Pages:** Build command empty, output directory `.`.
- After buying a domain, set the full `og:image` URL in `index.html`
  (see the comment there) and add the site to Google Search Console.

## Two things to update before launch

1. **Your WhatsApp number** — one place only: the top of `assets/js/site.js`.
   Example: `var WHATSAPP_NUMBER = "919876543210";`
   (91 + your 10-digit number, no spaces). Every WhatsApp/call button and
   displayed number updates automatically.
2. **Your photo (optional)** — the About section currently uses a designed
   profile card. To use a real photo, add it under `assets/img/` and swap the
   card markup in `index.html`.

## Design system

- Ink navy `#0A1830` · Royal blue `#2563EB` · Amber gradient `#F59E0B → #F97316`
- WhatsApp green `#17753C` — used only for WhatsApp buttons
- Fonts: Plus Jakarta Sans (headings) + Inter (body)

## Notes

- The reviews section is intentionally hidden until real client reviews exist.
- Every demo carries a visible "DEMO WEBSITE" strip so no one mistakes it for a real business.
- First-3-clients offer (discount in exchange for an honest review + permission to showcase) can be added once clients arrive.
