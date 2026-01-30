# HVAC Static Website (Tailwind + AOS + Swiper)

## Project Overview
A fully responsive static HTML website for an HVAC business, designed with:
- Primary color: #01395E
- Secondary color: #008DEB
- Tailwind CSS (CDN)
- Font Awesome (CDN)
- AOS animations (CDN)
- Lenis smooth scrolling (optional)
- Swiper slider for the Home hero

## Pages
- index.html (Home)
- about.html
- services.html
- ac-repair.html
- ac-installation.html
- ac-replacement.html
- ac-tune-ups.html
- emergency-ac-repair.html
- faq.html
- contact-us.html

## File Structure (Suggested)
.
├── index.html
├── about.html
├── services.html
├── ac-repair.html
├── ac-installation.html
├── ac-replacement.html
├── ac-tune-ups.html
├── emergency-ac-repair.html
├── faq.html
├── contact-us.html
├── sitemap.xml
├── robots.txt
└── site-report.md

## Libraries (CDN)
In your <head>:
- Tailwind: https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4
- Font Awesome: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css
- AOS CSS: https://unpkg.com/aos@2.3.4/dist/aos.css
- Lenis CSS: https://unpkg.com/lenis@1.3.1/dist/lenis.css
- Swiper CSS: https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css

Before </body>:
- Swiper JS: https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js
- AOS JS: https://unpkg.com/aos@2.3.4/dist/aos.js
- Lenis JS: https://unpkg.com/lenis@1.3.1/dist/lenis.min.js

## Local Development
Option 1: VS Code Live Server
- Install “Live Server”
- Right-click index.html → Open with Live Server

Option 2: Python HTTP server
- python -m http.server 5500
Then open:
- http://localhost:5500

## Forms
Current form behavior:
- Client-side submit handler shows a success message and resets the form.

Production options:
- Netlify Forms (best if deploying on Netlify)
- Formspree (simple endpoint)
- Custom backend endpoint (PHP/Node)

## SEO Files
- sitemap.xml: lists all pages for search engines
- robots.txt: points crawlers to sitemap.xml

After deployment:
1) Replace https://example.com with your real domain in sitemap.xml and robots.txt
2) Submit sitemap.xml in Google Search Console

## Deployment
Netlify (recommended):
- Drag & drop folder OR connect GitHub repository
- Ensure sitemap.xml and robots.txt are in the root

Vercel:
- Import project from GitHub (static hosting works)

GitHub Pages:
- Push repo → Settings → Pages → Deploy from branch
- Ensure paths are correct for / (root)

## Notes
- Keep page filenames consistent with navigation links.
- If you rename any page, update:
  - navbar links
  - sitemap.xml
  - internal buttons/CTAs
