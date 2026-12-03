# A Special Day for Abisha

A restructured, modular version of the single-file birthday surprise website (`../abisha-birthday-surprise-index.html`) for **Tasnuva Islam Abisha**, preserving the exact visual design, WebGL 3D lily background, animations, Web Audio music, interactive sections, and responsive behavior.

---

## Project Structure

```text
abisha-birthday/
├── index.html                 # Entry HTML with all section markup & ordered CSS/JS links
├── README.md                  # Project structure, run & deployment instructions
├── assets/
│   ├── fonts/                 # Reserved for custom fonts (currently uses system Georgia/Arial)
│   └── images/                # Reserved for image assets
├── css/
│   ├── base.css               # Page reset, canvas, #birthday-ui overlay, WebGL fallback
│   ├── components.css         # Cards, loader, flowers, story, envelope/letter, secret door, gift, final scene
│   ├── animations.css         # All @keyframes and @media (prefers-reduced-motion: reduce) rules
│   └── responsive.css         # Mobile breakpoints (@media (max-width: 480px))
└── js/
    ├── main.js                # Shared helpers ($ / show) and replay handler
    ├── flower-background.js   # WebGL 3D point-lines lily scene & fallback
    ├── pixel-heart.js         # 9x9 pixel-heart loading progress & transition to reveal
    ├── music.js               # Web Audio API instrumental tone (startMusic / stopMusic)
    ├── flower-rain.js         # Falling emoji flower rain (startFlowerRain / stopFlowerRain)
    ├── letter.js              # Sealed wax envelope & typewriter letter
    └── (secret door & gift steps removed)
```

---

## Running Locally

Because all scripts use classic `<script defer>` tags without external build tools or CORS-restricted ES modules, you can run the site in two ways:

1. **Direct Browser Open**: Open `abisha-birthday/index.html` directly in any modern browser.
2. **Local Static Server**:
   ```bash
   npx serve abisha-birthday
   # or
   python -m http.server 8080 --directory abisha-birthday
   ```
   Then visit `http://localhost:8080`.

---

## Deploying to Vercel

1. Push the repository (or the `abisha-birthday/` directory) to GitHub/GitLab/Bitbucket, or deploy with the Vercel CLI:
   ```bash
   cd abisha-birthday
   npx vercel --prod
   ```
2. Set the **Root Directory** to `abisha-birthday` (if deploying from the parent repo), leave **Build Command** empty, and set **Output Directory** to `.` (static site).
