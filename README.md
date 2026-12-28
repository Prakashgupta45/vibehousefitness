# VIBEHOUSE FITNESS: website proposal demo

A single-page, responsive website concept for **VIBEHOUSE FITNESS**, Drona Tower, EC Road, Dalanwala, Dehradun.

Built with React 19, Vite 7, Tailwind CSS 4, Framer Motion and Lucide icons. Frontend only: no backend, authentication or payments.

## Setup

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # local development, http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

`npm run build` produces a self-contained `dist/index.html` (scripts and styles inlined) that can be hosted on any static host. Photos, fonts and the map load from the internet, so an online connection is needed to see them.

## What is included

- Sticky navigation with active-section highlight, scroll progress and a mobile drawer
- Cinematic hero, editorial About section, interactive facility panels
- Demo trainer profiles, demo pricing with total / per-month view
- Filterable gallery with keyboard and swipe lightbox
- Placeholder testimonials
- Contact details, Google Map, WhatsApp links and a validated enquiry form
- Mobile Call / WhatsApp / Join bar, reduced-motion support, focus management

## Project structure

```
src/
  data/site.ts        All business details, copy lists, plans, trainers, gallery
  components/         One file per section
  components/ui/      Button, Reveal, SmartImage, Logo, icons
  hooks/              Dialog behaviour, scroll spy
  lib/                Image URL and scrolling helpers
  index.css           Colour and font tokens
```

Most content changes happen in `src/data/site.ts`. Headlines and section copy live in each section component.

## Confirm with the gym before launch

- [ ] Phone and WhatsApp number (**+91 92588 58721 is unverified**)
- [ ] Address, map pin and opening hours (hours are not shown yet)
- [ ] Real prices and plan inclusions (all current values are **demo pricing**)
- [ ] Facility zones and the "Why choose us" statements, including "Modern equipment"
- [ ] Brand story copy in the About section
- [ ] Trainer names, roles, photos and bios (current ones are **demo profiles**)
- [ ] Member testimonials, collected with permission (current ones are **placeholders**)
- [ ] Real photography of the gym to replace stock images
- [ ] Social media links (buttons currently show a "to be added" message)
- [ ] An official logo, if the gym has one (the current wordmark is a concept)
- [ ] A form service or backend: the enquiry form validates and confirms but **sends nothing**
- [ ] Remove the demo notices once the content is real

## Photo credits

Stock photos from [Pexels](https://www.pexels.com/license/), loaded from the Pexels CDN. They do not show VIBEHOUSE FITNESS or its staff. A photo's page is `https://www.pexels.com/photo/<id>/`.

| Photographer | Photo IDs |
| --- | --- |
| Tima Miroshnichenko | 5327533, 5327534 |
| foad shariyati | 28978375, 29392546, 29392549, 29793975 |
| Noval Gani | 40405167, 40405168 |
| Jessy Mesme | 14524649 |
| Nica's Photo | 13863730 |
| Andrea Piacquadio | 3888343 |
| Ivan S | 4164463 |
| Abdelilah Hibat Allah | 33846716 |
| Eduardo Cano Photo Co. | 5497493 |
| Andreas Suwardy | 39134632 |
| Asso Myron | 32695885 |
| Joshua Brown | 13197535 |
| Luke Miller | 15373908 |
| Ben Pasquel | 12652601 |
| Victor Freitas | 2261481 |
| Luis Pelegrin | 38641856 |
| Bilal Karadağ | 17944268 |
| cottonbro studio | 7671467 |
| Ketut Subiyanto | 4720777 |
