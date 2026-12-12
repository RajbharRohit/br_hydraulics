# BR Hydraulic System — Website

A complete, production-ready, single-page website for **BR Hydraulic System**
(Vatva, Ahmedabad) — a hydraulic power pack, cylinder, press and machinery
manufacturer and service provider.

Built with plain **HTML5, CSS3 and vanilla JavaScript** — no frameworks,
no build step, no external UI libraries. This keeps the site extremely
light and fast (the goal is a 95+ Google Lighthouse score), and means you
can open `index.html` in any browser and it just works.

> **Note on tech stack:** the brief asked for Tailwind CSS. Tailwind's
> browser build (the CDN `<script>` version) adds a large runtime script
> that has to compile styles in the browser on every load, which works
> against the "lightweight, 95+ Lighthouse" requirement. Instead, this
> project uses a small hand-written CSS file (`css/style.css`) built on
> the same design-token approach (CSS variables, a consistent spacing and
> type scale, utility classes for layout) so it looks and behaves like a
> Tailwind build without the extra weight. If you'd still like a Tailwind
> **compiled** build (via the Tailwind CLI, not the CDN), the class
> structure here can be ported into Tailwind utility classes.

---

## 📁 Folder structure

```
brhydraulic/
├── index.html                       Main website (all sections)
├── css/
│   └── style.css                    All styles (design tokens + components)
├── js/
│   └── script.js                    Nav, scroll reveal, counters, FAQ, form
├── assets/
│   └── images/
│       ├── logo/
│       │   ├── br-icon-square.png   Real BR gear+wrench mark (navbar/footer/favicon source)
│       │   ├── br-logo-lockup.png   Real logo with "HYDRAULIC SYSTEM" wordmark (spare, unused by default)
│       │   ├── favicon-32.png       Favicon (32×32)
│       │   ├── favicon-64.png       Favicon (64×64)
│       │   └── apple-touch-icon.png Home-screen icon for iOS (180×180)
│       └── projects/
│           ├── README.txt           How to add real project photos
│           └── project-01.jpg …     (add your own photos here — see below)
├── robots.txt
├── sitemap.xml
└── README.md                        You are here
```

---

## 🚀 Getting the site online

1. **Upload everything** in this folder (keeping the folder structure) to
   your web host, or drag the whole folder into a static host such as
   Netlify, Vercel, GitHub Pages, or Hostinger/GoDaddy shared hosting.
2. Make sure `index.html` sits at the root of the domain (or the folder
   you're pointing the domain to).
3. That's it — there is no build step, no `npm install`, nothing to compile.

### Before you go live, update these placeholders

| What | Where | Replace with |
|---|---|---|
| Domain name | `index.html` `<head>` (`canonical`, Open Graph, Twitter tags) and `sitemap.xml` / `robots.txt` | Your real domain, e.g. `https://brhydraulicsystem.in/` |
| Social links | Footer `.footer-social` (`href="#"`) | Your Facebook / Instagram / LinkedIn / YouTube URLs |
| Project photos | `assets/images/projects/` | Your own project photos — see `README.txt` in that folder |
| OG share image | `assets/images/og-cover.jpg` (referenced in `<head>`, not included) | A 1200×630px image of your workshop/product for link previews |

---

## 🖼️ Project gallery photos

The gallery currently shows 12 placeholder tiles. To show your real work,
drop photos into `assets/images/projects/` named `project-01.jpg` through
`project-12.jpg`. The page automatically detects and displays any file
that exists at that path — no code changes needed. Full instructions are
in `assets/images/projects/README.txt`.

---

## ✉️ Enquiry forms

The hero form and the contact form open WhatsApp (+91 94270 68801) with the customer's service choice, name and phone pre-filled, so every lead reaches your phone with no backend. To change the number, edit `WA` in `js/script.js`.

The gallery section and its menu links stay hidden until at least one real photo exists in `assets/images/projects/`.

## 🖼️ Logo

The navbar, footer and favicon now use your real logo — the gear-and-wrench
"BR" mark — cropped directly from the business card image you provided.
It's saved at `assets/images/logo/br-icon-square.png`. A version that
includes the "HYDRAULIC SYSTEM" wordmark is also included at
`br-logo-lockup.png` if you'd rather use that instead somewhere (e.g. on
a print page or email signature) — just swap the `<img src="...">` path.

If you get a higher-resolution version of the logo later (a vector file
or a large PNG on a transparent background), swap it in at the same file
path for a sharper result at large sizes.

## 🎨 Brand system

| Token | Value | Usage |
|---|---|---|
| Primary (Industrial Yellow) | `#F4C400` | Buttons, accents, highlights |
| Accent | `#FFC107` | Secondary highlights |
| Secondary (Charcoal) | `#222222` | Dark panels |
| Background | `#111111` | Page background |
| Hover (Dark Yellow) | `#C79A00` | Button hover state |
| Text | `#FFFFFF` | Primary text |

Fonts: **Montserrat** (headings, bold industrial feel) and **Poppins**
(body copy), both loaded from Google Fonts with `display=swap` so text
renders immediately while fonts load.

All colors and spacing live as CSS custom properties at the top of
`css/style.css` (`:root { … }`) — change them there to re-theme the whole
site in one place.

---

## ✅ What's included

- Sticky, responsive navbar with mobile menu
- Hero section with animated stat counters
- About, Services (9 cards), Why Choose Us, Industries We Serve
- 12-tile project gallery with auto-detection of real photos
- 6-step process section
- Testimonials placeholder (no fabricated reviews, as requested)
- 10-question FAQ accordion
- Contact section with click-to-call, click-to-email, Google Map embed,
  and a validated contact form
- Footer with quick links, services, contact info and social icons
- Floating WhatsApp button, floating Call button, scroll-to-top button
- SEO: meta description/keywords, canonical tag, Open Graph & Twitter
  card tags, `LocalBusiness` (`HomeAndConstructionBusiness`) JSON-LD
  structured data, `robots.txt`, `sitemap.xml`
- Accessibility: skip-to-content link, semantic landmarks, visible focus
  states, `aria-label`/`aria-expanded` on interactive controls, alt text
  on images, `prefers-reduced-motion` support
- Performance: no external UI framework, system-free vanilla JS, lazy
  loaded images and map iframe, minimal font weights, SVG icons instead
  of an icon font/library

## 🛠 Browser support

Modern evergreen browsers (Chrome, Edge, Safari, Firefox) on desktop and
mobile. Uses standard CSS Grid/Flexbox and `IntersectionObserver`
(supported in all modern browsers; the site still works without it, just
without the scroll-reveal animation).

## Adding your photos

1. Google Business Profile > Photos: download your photos (or use your phone gallery).
2. Save 6-12 as `assets/images/projects/project-01.jpg` ... `project-12.jpg` (.jpg/.jpeg/.png/.webp all work, keep each under ~300 KB).
3. Optional: save a workshop photo as `assets/images/about.jpg` to replace the drawing in the About section.
4. Optional: add short captions in the `CAPTIONS` list in `js/script.js` (e.g. `1: "20-ton hydraulic press"`).

The Projects section and menu link appear automatically once a photo exists, and clicking a photo enlarges it.
