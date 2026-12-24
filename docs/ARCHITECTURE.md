# Saffron architecture

Saffron is a single-page, front-end only concept site for a restaurant that doesn't exist. The design comes from the spice itself: saffron yellow, crocus violet, and the three crimson threads of each flower, which return as the threads in the hero, the menu underline and the lamp cords.

## Components

| Part | What it does |
| --- | --- |
| `src/App.jsx` | Page order; the root element is `#top` |
| `components/Navbar.jsx` | Links to `#story`, `#menu`, `#room` and `#reserve`; a sheet on phones |
| `components/Hero.jsx` | Wordmark, flower and the three simulated threads |
| `components/Field.jsx` | The 150-flower canvas scene, the scale and the kitchen text |
| `components/Menu.jsx` | Dish list and the pinned plate |
| `components/Room.jsx` | The dining room scene, daylight to night |
| `components/Reservation.jsx` | Form, validation and the table seen from above |
| `components/Footer.jsx` | Section links, credits and the portfolio line |
| `components/PortfolioNotice.jsx` | Portfolio notice in a native `<dialog>`, once per visit (`sessionStorage`) |
| `art/Crocus.jsx` | The flower, plus the points where the threads leave it |
| `art/plates.jsx` | The nine dishes, each a list of parts served one after another |
| `lib/motion.js` | Easing, a seeded random generator, `useReducedMotion` and `useScrollScene` |
| `src/index.css` | Layout and CSS animation; colours and fonts are named in `tailwind.config.js` |
| `api/reserve.php` | Optional sample endpoint for local use, not deployed |

## Data flow

The menu and all copy are static in the components. The only state is the selected dish, the form, and whether the notice has been seen.

The form validates in the browser. If `VITE_RESERVE_API` is set it posts JSON there and shows an error when the call fails. If it is unset, which is the case on the live demo, no request is made and the confirmation says that nothing was booked or saved.

## Animation

- **Threads (`Hero.jsx`).** Three Verlet ropes stepped at a fixed rate, so they move the same on 60 Hz and 120 Hz screens. Each is drawn as one tapered SVG path. The loop stops when the hero is off screen or the tab is hidden.
- **Scroll scenes (`Field.jsx`, `Room.jsx`).** A tall section with a sticky stage. `useScrollScene` turns the scroll position into a smoothed 0 to 1 value and stops once it has caught up. Every frame is computed from that value alone, so scrolling back plays the scene in reverse.
- **Plates (`Menu.jsx`).** Changing the dish remounts its parts, and a CSS delay per part serves them in order.
- **Reduced motion.** With `prefers-reduced-motion`, the pinned scenes collapse to one screen showing their finished state, and all CSS animation is off.

## Hosting

GitHub Pages through `.github/workflows/deploy.yml`: every push to `main` runs `npm ci && npm run build` and deploys `dist/`.

## Key decisions

- **Everything is drawn, no photos.** The site used to load stock photos from Unsplash, which made it look like many other restaurant templates and depended on another server. Drawings are its own, load with the page and can be animated part by part.
- **No animation library.** The scenes need a rope simulation and a canvas, which a library wouldn't provide. The rest is CSS.
- **Canvas for the field, SVG elsewhere.** 150 flowers with moving threads are too many SVG nodes to update every frame. The other drawings are few enough, and SVG stays sharp and styleable.
- **No real backend.** The demo has to cost nothing to host, so nothing is stored. The form no longer posts to an endpoint that doesn't exist on GitHub Pages.
- **No invented praise.** Michelin stars, a satisfaction score and a quote credited to a real magazine were removed. The phone number and email address are clearly placeholders.
- **Main fonts are preloaded.** `index.html` preloads the two Latin fonts, so on a slow connection they arrive before the script draws the page. A width-matched Georgia stands in if they are late, which keeps the wordmark on the page.
- **The room scales by height.** Phones crop to the middle window and wide screens show more wall, so the text above the windows always has space.

## Links

- Live demo: https://youssefabotaleb20.github.io/saffron-restaurant/
- Portfolio: https://youssefabotaleb20.github.io/Portfolio/
