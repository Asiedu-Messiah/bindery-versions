# Bindery

A landing page for **Bindery**, a fictional creator-commerce product — one place to
sell courses, downloads, and memberships, with the storefront, email list, and
checkout under a single roof.

Built as a static site: plain HTML, CSS, and a little vanilla JavaScript. No build
step, no dependencies, no framework.

## Pages

- **`index.html`** — home. Hero with the interactive shop builder, a proof strip,
  the four-step "whole job" sequence, pricing, and a closing quote.
- **`courses.html`** — courses feature with a clickable lesson switcher, plus a
  swipeable testimonial rail.

Both pages share the same nav, footer, and base styles, and cross-link to each other.

## Features

- Fully responsive layout with a fluid type scale (`clamp()`-based).
- An interactive **shop builder** on the home page — tick products and watch a
  mock storefront update live.
- A **lesson switcher** on the courses page — click a lesson to swap the panel
  content and progress bar, all driven by `data-*` attributes.
- A **testimonial rail** — scroll-snapping carousel with arrows, generated dots,
  keyboard support, and a scroll handler that keeps the active dot in sync.
- Accessible interactions throughout: `aria-pressed` / `aria-current` state,
  `aria-live` region for the storefront, visible focus rings, and reduced-motion
  support.
- System-font fallbacks with Google Fonts (Fraunces, Inter, JetBrains Mono).

## Project structure

```
bindery/
├── index.html          # Home page
├── courses.html        # Courses + testimonials page
├── css/
│   ├── styles.css      # Shared base + home-page styles; design tokens in :root
│   └── courses.css     # Courses-page styles (feature panel, testimonial rail)
├── js/
│   ├── builder.js      # Home: hero shop-builder
│   ├── course.js       # Courses: lesson switcher
│   └── rail.js         # Courses: testimonial rail
├── assets/
│   └── favicon.svg     # Logo mark
├── README.md
├── LICENSE
└── .gitignore
```

Each page loads `styles.css` first (tokens + shared components), then its own
page CSS and scripts. Every script guards its own markup, so loading one on the
wrong page is a harmless no-op.

## Running locally

It's a static site, so any of these work. From the project root:

```bash
# Python 3
python3 -m http.server 8000

# Node (if you have it)
npx serve .
```

Then open <http://localhost:8000>.

You can also just open `index.html` directly in a browser — the only reason to use
a server is so relative paths and fonts resolve exactly as they would in production.

## Design tokens

Colors, type families, the fluid scale, and layout widths are all CSS custom
properties defined at the top of `css/styles.css`:

| Token      | Value      | Role                    |
|------------|------------|-------------------------|
| `--ink`    | `#141B22`  | Primary text / dark UI  |
| `--paper`  | `#FBF9F5`  | Page background         |
| `--ochre`  | `#E0A340`  | Accent / logo mark      |
| `--moss`   | `#2F6B4F`  | Interactive / emphasis  |
| `--slate`  | `#5C6B76`  | Secondary text          |

Change a token once and it propagates everywhere.

## License

MIT — see [LICENSE](LICENSE). Bindery is a fictional company; this is a design
exercise, not a real product.
