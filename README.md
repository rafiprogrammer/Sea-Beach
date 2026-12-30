# Sugandha Journal

A self-contained travel blog about **Sugandha Beach** — the lively central stretch of Cox's Bazar Beach in Bangladesh, known for its seafood stalls, beach market, and sunset walks between Laboni and Kolatoli Points.

## What's included

- Editorial landing page with custom coastal illustration (no external image files required)
- Six full travel stories with an in-page article reader (modal, keyboard accessible)
- Interactive field guide tabs: getting there, best time to go, seafood, tips & etiquette
- "A slow day at Sugandha" itinerary timeline
- Illustration gallery with lightbox
- Postcard form with client-side validation (demo only — no backend)
- Responsive design for desktop, tablet and mobile

## Run it

No build tools needed. Open `index.html` in a browser, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

```
index.html          Page markup
css/styles.css      Styles and responsive layout
js/main.js          Stories, gallery data and interactions
assets/*.svg        Original beach illustrations
```

No external fonts, scripts or images are required — the site works fully offline with system serif and sans-serif fonts.
