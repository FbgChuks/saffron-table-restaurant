# Saffron Table — Modern West African Fine Dining, Lekki

A client-grade, single-page restaurant website built with semantic HTML, modern CSS and vanilla JavaScript. No build step and no dependencies beyond Google Fonts and Unsplash photography.

## Design

Warm editorial fine dining: cream, charcoal and saffron palette; Fraunces serif display type paired with Jost; full-bleed photographic hero with overlay navigation; numbered sections (01–06), drop cap, dotted price leaders, arched image crops, offset gallery and oversized ghost typography in the chef section.

## Features

- Full-bleed hero with slow zoom, gradient shade, opening-hours meta strip and scroll cue
- Sticky header that turns frosted cream on scroll; animated underline nav; mobile menu
- Split story section with layered photography and "Est. 2019" stamp
- Menu with category tabs (To Begin / Mains / Sweet & Sips / Everything), dish photography, Naira prices
- Add-to-order cart: slide-in drawer, quantity controls, remove, subtotal + 10% service + total, toast confirmations, checkout success state
- Chef section with portrait, plating detail shot, pull-quote and stats
- Offset gallery strip with captions and hover zoom
- Testimonials (first names only)
- Reservation panel with full validation (name, phone, guests, date — past dates and Mondays rejected, time) and a personalised success state
- Rich footer, scroll-reveal animations (respecting `prefers-reduced-motion`), accessible focus states, skip link, ARIA labelling, SEO/Open Graph meta, Restaurant JSON-LD, inline SVG favicon
- Fully responsive with no horizontal overflow; lazy-loaded imagery below the hero

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

- `index.html` — markup and content
- `styles.css` — design system and responsive layout
- `script.js` — nav, tabs, cart, reservation validation, reveal animations

Contact details on the page are fictional placeholders (555 number, `.example` email) ready to be swapped for live details.
