# Paste this into any AI, then add your request and the relevant part of main.js

I have a portfolio site called "Praise's solar system". Plain HTML, CSS and JavaScript with Three.js r128 from a CDN, no build step. Files: index.html, style.css, main.js.

How it works: a rocket flies between planets. Sun = me, Mercury = Farmwise (crop disease detection, under construction), Earth = Folio (NGX stock and dividend tracker, black and green), Mars = Shelfie (virtual bookshelf, cream and walnut), Jupiter = Edible (meal plans from grocery receipts, purple), Pluto = Edible's old waitlist.

In main.js: the `S` list holds the text and links. `SURF` holds one shader per planet surface, painted once into a texture by `bake()`. Each planet's 3D decorations follow its comment.

Rules:
- Planets should look like believable planets AND clearly belong to their product. Imagination is welcome.
- No halo or ring shells around planets.
- Must run smoothly on a laptop and a phone: never run noise shaders every frame.
- Give me only the changed blocks, saying exactly what to replace.

My request: Make travel scroll-driven on desktop and touch. Scroll position should set how far the rocket and camera are between two planets, forwards and backwards, and gently settle on the nearest planet when I stop. Keep the star map working.
