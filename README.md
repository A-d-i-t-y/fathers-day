# Papa ❤️ — Father's Day Memory Website (2026)

A premium, cinematic, dark-luxury single-page website made for Papa.
No build tools required — pure HTML / CSS / JS, works instantly in any browser.

## How to open it
1. Unzip the folder.
2. Double-click `index.html` — it opens directly in your browser (Chrome/Edge/Firefox).
3. That's it. No npm, no install, no server needed.

### Optional: run on a local server (smoother audio autoplay)
If your browser blocks the music autoplay, just click anywhere / press
"Tap to Begin" — it will start instantly. To avoid that screen entirely,
serve it locally:

```
cd papa-site
python3 -m http.server 8000
```
Then open: http://localhost:8000

## What's inside
```
papa-site/
├── index.html        → all sections (Hero, Safar, Galaxy, Unsaid, Letter, Stars, Finale)
├── style.css          → dark luxury cinematic theme (black/navy/gold)
├── script.js          → particles, scroll reveals, music, confetti, galaxy builder
├── assets/
│   ├── papa-meri-jaan.mp3   → background music
│   └── images/*.jpeg        → all your uploaded family photos
└── README.md
```

## Sections included
1. **Hero** — cinematic intro with floating particles + emotional lines
2. **Yaadon Ka Safar** — 3 chapters (Safar / Sahara / Aaj) with photo reveals
3. **Memory Galaxy** — grid of floating glass photo cards, each with a caption on hover
4. **Things I Never Said** — animated gratitude cards
5. **Letter** — "Ek Chhota Sa Sandesh" handwritten-style note
6. **Stars of Lessons** — clickable stars (Mehnat, Discipline, Respect, Family, Responsibility)
7. **Grand Finale** — photo collage + Happy Father's Day message + soft confetti

## Customizing further
- To add/remove photos in the Galaxy, edit the `galaxyData` array at the
  top of `script.js` — just point to any file in `assets/images/`.
- To change the music, replace `assets/papa-meri-jaan.mp3` (keep the same filename,
  or update the `src` in `index.html`'s `<audio>` tag).
- All text is in Hinglish and easy to edit directly inside `index.html`.

Happy Father's Day, Papa. ❤️
