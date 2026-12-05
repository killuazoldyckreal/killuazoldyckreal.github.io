# Coder Killua — Interactive 3D Portfolio

A from-scratch portfolio experience built with semantic HTML, original CSS and vanilla JavaScript + Three.js. The site uses a persistent procedural 3D universe that responds to page scroll, pointer movement and direct object selection.

## Experience

- Procedural spiral galaxy and deep-field star particles
- Scroll-linked camera travel through the scene
- Draggable 3D universe with interactive project panels and skill orbs
- Project detail modal, responsive glass UI and 3D hover tilt
- Command palette (`Ctrl/Cmd + K`) and local terminal
- Motion toggle, reduced-motion support and mobile quality scaling

## Run locally

Because the project uses native JavaScript modules and an import map, serve it over HTTP:

```bash
python -m http.server 8000
# open http://localhost:8000
```

Three.js is loaded from jsDelivr. No build step or package installation is required.

## Customize content

Edit `js/data.js` to update the profile, skills, social links and project entries. The 3D project panels and HTML project cards are generated from the same data.

## Repository structure

```
index.html
styles/site.css
js/
  data.js
  main.js
media/
  killua.PNG
  github.svg
CNAME
```

The 3D scene is authored for this portfolio; it does not reuse the previous site's HTML, CSS or JavaScript.
