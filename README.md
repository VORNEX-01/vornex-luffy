# Straw Hat Luffy

A small interactive voyage with Monkey D. Luffy, built for the browser. A living ocean, a little wooden boat, expressive character animations and playful reactions make this more than a static landing page.

**Live Demo:** [vornex-luffy.netlify.app](https://vornex-luffy.netlify.app/)

<p align="center">
  <img src="public/screenshots/voyage.png" alt="Straw Hat Luffy sailing through a moonlit ocean" width="100%" />
</p>

<p align="center">
  <img src="public/screenshots/ship-settings.png" alt="In-game ship settings panel" width="100%" />
</p>

## Experience

- **A living sea** — animated sky, drifting clouds, stars, moonlight, ocean movement, reflections and a gently rocking boat.
- **Character reactions** — Luffy follows the pointer, turns his head, blinks, blushes, laughs and chases his hat when a gust hits.
- **A playful world** — click Luffy, feed him, swipe for a gust, tap the sea for splashes or interact with the sky.
- **Wanted poster** — a live portrait and bounty counter that grows as you play.
- **Captain's Log** — persistent crew challenges, completion progress and interaction records.
- **Ship Settings** — ambient audio toggle, master volume, day/night control and a quick controls guide.
- **Responsive input** — pointer and touch interactions, plus keyboard shortcuts on desktop.
- **Reduced-motion support** — respects the operating system's motion preference.

## Controls

| Input | Action |
| --- | --- |
| Move pointer / drag | Guide the boat and make Luffy look around |
| Click Luffy | Laugh |
| Hover over Luffy | Blush |
| Swipe quickly across Luffy | Trigger the hat chase |
| Click the meat | Feed Luffy |
| Click the sea | Make a splash |
| Click the moon / sun | Switch day and night |
| L | Laugh |
| G | Gust |
| F | Feed |
| T | Toggle day / night |
| M | Toggle sound |
| Esc | Close the open panel |

## Built with

- React 19
- Vite 7
- Canvas 2D
- Web Audio API
- CSS animations and responsive layouts

## Run locally

~~~bash
npm ci
npm run dev
~~~

Create a production build:

~~~bash
npm run build
npm run preview
~~~

The production output is generated in dist/ and can be hosted as a static site.

## Project structure

~~~text
src/
  components/
    HarborPanel.jsx
    HarborPanel.css
    Poster.jsx
  scene/
    engine.js
    luffy.js
    palette.js
  App.jsx
  audio.js
  index.css
public/
  frames/
  screenshots/
tools/
  build_frames.py
~~~

## Credits

This project is a remix of the original [luffy repository](https://github.com/niranjan22r-source/luffy). The original character animation atlases and the upstream scene foundation remain credited to the original author. This version adds the Captain's Log, Ship Settings, configurable audio, project presentation and supporting documentation.
