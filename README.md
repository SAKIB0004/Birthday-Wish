# A Special Day for Abisha ✧

A small, self-contained birthday surprise for **Tasnuva Islam Abisha** — a cinematic single-page experience built with plain HTML, CSS, and JavaScript. No frameworks, no build step, no external assets.

The page pairs a slowly rotating **WebGL lily made of points and lines** with a sequence of interactive moments: a greeting, a pixel-heart loader, a birthday reveal, falling flowers, a wax-sealed letter that types itself out, and a closing wish.

Ready to deploy as a static site on **Cloudflare Pages**.

---

## The Experience

1. **Intro** — A quiet greeting and a single button: *A little something for you*.
2. **Loading** — A 9×9 pixel heart fills pixel by pixel while the progress bar and messages count up.
3. **Reveal** — The birthday message appears and flower rain begins to fall.
4. **Personal Letter** — Break the wax seal on the envelope to unfold a handwritten-style note that types itself out line by line.
5. **Finale** — A closing wish, then **Experience it again** resets the whole sequence.

While all of this happens, the lily background drifts, reacts gently to the pointer, and can be paused with the **Space** bar. The music is generated live with the Web Audio API, so there are no audio files to load.

---

## Features

- **Zero dependencies** — no npm install, no bundler, no CDN requests.
- **WebGL lily background** — a 3D point-line flower with subtle parallax and an animated breeze.
- **Graceful fallback** — if WebGL is unavailable, the canvas is hidden and a warm CSS gradient takes over.
- **Pixel-heart loader** — a 9×9 heart fills in sync with the progress percentage.
- **Falling flower rain** — emoji blossoms drift down with randomized size, speed, and sway.
- **Interactive envelope** — clickable and keyboard-accessible (`Enter` / `Space`), with a typewriter letter.
- **Procedural music** — a soft looping melody synthesized on first interaction (respecting browser autoplay rules).
- **Replayable** — one button resets progress, music, flowers, and screen state.
- **Responsive** — cards scroll internally on small screens; tuned breakpoint at `480px`.
- **Reduced-motion aware** — skips the typewriter effect and tones down animations when the OS requests it.

---

## Project Structure

```text
abisha-birthday/
├── index.html                 # Page markup, screen sections, ordered CSS/JS links
├── README.md
├── css/
│   ├── base.css               # Reset, fixed canvas, #birthday-ui overlay, WebGL fallback
│   ├── components.css         # Cards, buttons, loader, flowers, envelope, letter, finale
│   ├── animations.css         # @keyframes and prefers-reduced-motion rules
│   └── responsive.css         # Small-screen adjustments (max-width: 480px)
└── js/
    ├── main.js                # Screen switching helper ($ / show) and replay controller
    ├── flower-background.js   # WebGL lily scene, pointer parallax, Space-to-pause, fallback
    ├── pixel-heart.js         # Heart grid, progress simulation, transition to reveal
    ├── music.js               # Web Audio melody (startMusic / stopMusic)
    ├── flower-rain.js         # Falling flower spawner (startFlowerRain / stopFlowerRain)
    └── letter.js              # Envelope opening, typewriter letter, finale transition
```

Scripts are loaded with classic `<script defer>` tags and share a few globals (`show`, `startMusic`, `startFlowerRain`, etc.), so load order in `index.html` matters.

---

## Running Locally

There is nothing to install or compile. Pick whichever is easiest:

**Open the file directly**

Double-click `index.html`, or open it in any modern browser. Everything works from `file://` because the scripts are classic scripts and no data is fetched.

**Serve it over HTTP** (recommended for a closer-to-production check)

```bash
# from inside abisha-birthday/
npx serve .
# or
python -m http.server 8080
```

Then visit `http://localhost:8080` (or the port `serve` prints).

---

## Deploying to Cloudflare Pages

Cloudflare Pages hosts static sites for free, with automatic HTTPS and a global CDN. Because this project has no build step, deployment is just "upload these files".

### Option A — Connect the Git repository (recommended)

1. Push this repository to GitHub or GitLab.
2. Open the [Cloudflare dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository.
4. Use these build settings:

   | Setting                  | Value                    |
   | ------------------------ | ------------------------ |
   | Framework preset         | **None**                 |
   | Build command            | *(leave empty)*          |
   | Build output directory   | `/` (repository root)    |
   | Root directory           | `/` (if this folder is the repo root) |

5. Click **Save and Deploy**. Every push to the production branch redeploys automatically, and pull requests get preview URLs.

> If the repository contains this project inside a subfolder (for example `abisha-birthday/`), set **Root directory** to that folder and keep **Build output directory** as `/`.

### Option B — Deploy from the command line with Wrangler

Requires Node.js 18+.

```bash
# from inside abisha-birthday/
npx wrangler login
npx wrangler pages deploy . --project-name abisha-birthday
```

The first deploy creates the Pages project; later runs upload a new deployment. Wrangler prints the live `*.pages.dev` URL when it finishes.

To redeploy after changes:

```bash
npx wrangler pages deploy . --project-name abisha-birthday
```

### Option C — Direct upload in the dashboard

1. Go to **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name the project (for example `abisha-birthday`).
3. Drag the **contents** of this folder (`index.html`, `css/`, `js/`) into the upload area — not the folder itself.
4. Click **Deploy site**.

### Custom domain

After the first deployment, open the project in the Cloudflare dashboard → **Custom domains** → **Set up a custom domain**, then follow the DNS instructions. HTTPS is provisioned automatically.

No `_headers`, `_redirects`, or Worker configuration is needed — the site is plain static HTML.

---

## Customizing

| What to change | Where |
| --- | --- |
| Names, greetings, birthday text | `index.html` (screen sections) |
| The personal letter | `fullLetter` in `js/letter.js` |
| Letter sign-off and typing speed | `letter.js` (`signoff`, `setInterval` delay) |
| Loader messages and progress timing | `js/pixel-heart.js` |
| Flower emoji and spawn rate | `js/flower-rain.js` |
| Melody notes and tempo | `js/music.js` (`notes`, `setInterval` delay) |
| Colors, fonts, card styling | `css/base.css` and `css/components.css` |
| Lily shape, colors, camera motion | `js/flower-background.js` |
| Animation timings and motion preferences | `css/animations.css` |

The theme is built around deep plum/black backgrounds, dusty rose (`#d99ab5`), pink accents (`#c64f83`, `#ffd1e0`), and a muted gold trim (`rgba(213, 173, 101, …)`).

---

## Accessibility & Browser Support

- Best experienced in current versions of Chrome, Edge, Firefox, and Safari.
- Requires WebGL for the lily scene and Web Audio for music; both fail gracefully.
- The envelope is operable by mouse, touch, and keyboard, and screens announce changes via `aria-live`.
- Cards scroll internally when content exceeds the viewport, so long letters remain readable on phones.
- Respects `prefers-reduced-motion: reduce`.

---

Made with warmth, for Abisha. ♡
