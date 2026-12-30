# Sugandha Journal

> A slow travel blog about **Sugandha Beach** — the lively central stretch of Cox's Bazar Beach in Bangladesh, known for its seafood stalls, beach market, and sunset walks between Laboni and Kolatoli Points.

A lightweight, self-contained static website built with plain HTML, CSS and JavaScript. No frameworks, no build step, no external assets — open `index.html` and it just works.

---

## Features

- **Editorial landing page** with a hero illustration, intro story, and "at a glance" facts card
- **6 full travel stories** with an accessible in-page article reader (click any *Read story*)
- **Interactive field guide** with keyboard-accessible tabs: getting there, when to go, eat & drink, tips & etiquette
- **"A slow day at Sugandha"** itinerary timeline
- **Illustrated gallery** (6 scenes) with a lightbox viewer
- **Postcard form** with client-side validation — demo only, no backend or data collection
- **Responsive design** for desktop, tablet and mobile, including a collapsible mobile menu
- **Accessibility & SEO basics**: semantic HTML, skip link, `alt` text, ARIA roles, focus trap in modals, reduced-motion support, meta description

---

## Built with

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic content |
| CSS3 (Grid, Flexbox, media queries) | Layout, styling, responsive behaviour, subtle animations |
| Vanilla JavaScript (ES6+) | Article reader, tabs, lightbox, form validation, mobile nav, scroll effects |
| SVG | Six original coastal illustrations in `assets/` |
| System font stacks | Editorial serif headings + clean sans-serif body (no external font requests) |

No package manager, framework, database or server is required.

---

## Project structure

```
.
├── index.html          # Main page markup
├── css/
│   └── styles.css      # Styles, design tokens, responsive rules
├── js/
│   └── main.js         # Story & gallery content + all interactions
├── assets/
│   ├── hero-beach.svg
│   ├── seafood-stalls.svg
│   ├── beach-walk.svg
│   ├── sunset-laboni.svg
│   ├── beach-market.svg
│   └── palm-cove.svg
└── README.md
```

---

## Run locally

Just double-click `index.html`, or serve the folder with any static server:

```powershell
# Python (Windows / macOS / Linux)
python -m http.server 8000
```

```bash
# Node.js (optional)
npx serve .
```

Then open `http://localhost:8000`.

---

## Customise it

**Edit a story or add a new one** — all articles live in the `posts` array at the top of `js/main.js`. Each entry has a `tag`, `date`, `read`, `title`, `excerpt`, `image`, `alt`, and a `body` array of `{ p }`, `{ h3 }`, and `{ quote }` blocks. The journal cards and article reader are generated automatically from that array.

**Edit gallery images** — update the `gallery` array right below `posts` in `js/main.js`.

**Change colours or fonts** — edit the CSS variables at the top of `css/styles.css` (`--sea`, `--sand`, `--coral`, `--font-display`, `--font-body`, etc.).

**Replace the illustrations** — drop your own photos into `assets/` and update the filenames in `js/main.js` and `index.html`.

**Turn the form into a real contact form** — point the submit handler in `js/main.js` at a form service such as Formspree, or connect your own backend.

---

## Deploy to GitHub Pages

1. Create a new repository on GitHub and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Sugandha Journal"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, then select `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/` after a minute or two.

Because all paths are relative (`css/styles.css`, `assets/...`), the site works both at the domain root and at a `/repo-name/` subpath.

---

## Note on content and imagery

Travel information is a general guide and should be double-checked before a trip (seasons, transport, prices and local conditions can change). All illustrations in `assets/` are original vector artwork created for this project.

---

## License

Add a license of your choice (for example [MIT](https://opensource.org/licenses/MIT)) if you plan to share or fork this publicly.
