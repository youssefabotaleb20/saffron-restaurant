# Saffron

A concept website for a Mediterranean restaurant in Zamalek, Cairo. It is a portfolio project, not a real restaurant: the menu, prices and contact details are made up, and the reservation form sends nothing.

**Live demo:** https://youssefabotaleb20.github.io/saffron-restaurant/ · Part of [Youssef Abotaleb's portfolio](https://youssefabotaleb20.github.io/Portfolio/)

![The Saffron home page: a violet crocus with three red threads falling over the restaurant's name](docs/screenshot.jpg)

## What's in it

- **Opening flower.** A saffron crocus opens and its three threads fall over the wordmark. The threads are simulated ropes: they sway, react to the pointer and get longer as you scroll.
- **150 flowers, one gram.** Scrolling blooms a field of 150 flowers, then picks their threads into a scale that counts up to one gram.
- **Drawn menu.** Nine dishes, each drawn as SVG and plated one part at a time. On phones the plate stays pinned and follows the dish you are reading.
- **The room at dusk.** The dining room goes from daylight to night as you scroll, with feluccas on the Nile, and the lamps come on.
- **Reservation form.** A table seen from above gains a seat and a plate for each guest. Past dates and Mondays (closed) are refused with a clear message.
- **Portfolio notice.** Opens once per visit and is repeated in the footer.

There are no photos and no third-party requests. Everything is drawn in code and the fonts are self-hosted.

## Stack

React 18, Vite 5, Tailwind CSS 3. Fonts: Rakkas and Alexandria (Fontsource). The animation is plain CSS, SVG and Canvas 2D, with no animation library. An optional PHP endpoint is included for local use.

## Local setup

```bash
npm install
npm run dev      # http://localhost:5173/saffron-restaurant/
npm run build    # production build in dist/
npm run preview  # serve the build
```

To try the form against the sample PHP endpoint, copy `.env.example` to `.env.local`, then run this next to `npm run dev`:

```bash
php -S localhost:8000 -t api/
```

## Environment variables

| Name | Needed | What it does |
| --- | --- | --- |
| `VITE_RESERVE_API` | No | URL the reservation form posts to. Unset (as on the live demo), the form makes no request and says it is a demo. |

## Deploy

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`. Vite's `base` is `/saffron-restaurant/`; change it in `vite.config.js` if the repository name changes.

How it fits together: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
