# Ayandeep Maji — Portfolio XP (`AYANDEEP-XP`)

An interactive **photorealistic dusk bedroom** and **Windows XP desktop** portfolio inspired by [`lefotugrapher/kayzee-xp`](https://github.com/lefotugrapher/kayzee-xp). Step into a cozy collector's room at dusk, click the glowing CRT monitor to zoom inside a live Windows XP desktop, explore every project, play classic mini-games, or jump straight to the **Quick Recruiter View**.

> **Live Portfolio:** **[https://ayandeep777.github.io/Portfolio/](https://ayandeep777.github.io/Portfolio/)**  
> **Download Resume (1-Page ATS PDF):** **[Ayandeep_Maji_Resume.pdf](https://ayandeep777.github.io/Portfolio/Ayandeep_Maji_Resume.pdf)**  
> **Personalized Recruiter Link:** `https://ayandeep777.github.io/Portfolio/hi/<Company-Name>`

---

## Preview

### Photorealistic Collector's Dusk Bedroom Entry
![Ayandeep Maji Portfolio XP — Photorealistic Collector's Dusk Bedroom Scene](./public/images/room-dusk.jpg)

### Inside the Windows XP Desktop (`AYANDEEP-XP`)
![Windows XP Desktop — Classic Single-Hill Wallpaper](./public/images/xp-wallpaper-classic.jpg)

---

## Features

- **Photorealistic Collector's Dusk Bedroom**:
  - Smooth GPU-accelerated camera push-in zoom directly into the CRT monitor when clicked.
  - Warm fairy string lights draped above the window, over the framed posters, and across to the floating shelf (clear of the CRT screen).
  - Invisible, pixel-locked hotspots with clean floating object names on hover (**no clunky boxes**): **CRT Monitor**, **Desk Lamp**, **Coffee Mug**, **Boombox**, **Pokémon Cards**, **Hot Wheels Set**, **Goku**, **Luffy**, **Zoro**, **3 Framed Posters** (`Digital Sunset`, `Luffy · One Piece`, `Calm Horizon`), and **Hanging Lanyard**.
  - **Secrets Counter (`0/8`)**: Toggle the desk lamp lighting (keeps the CRT glowing in the dark!), play/pause lo-fi synth music from the boombox, inspect the **Charizard · Mew · Rayquaza** holographic Pokémon card trio, **Hot Wheels** die-cast car display, **Goku / Luffy / Zoro** anime figurines, open poster stories, inspect the coffee mug, or click the lanyard to open the résumé.
  - Personalized yellow sticky note on the monitor bezel via `/Portfolio/hi/<Company-Name>`.
- **Windows XP Desktop (`AYANDEEP-XP`)** — **8 Apps & Games**:
  - Classic single-hill cobalt-sky Bliss wallpaper, draggable/minimizable/maximizable windows, Start Menu, live taskbar clock, CRT scanline toggle, and **Step Back to Room**.
  - **My Projects**: Windows Explorer view with category folders (`AI & Analytics`, `Creative Tech`, `Web Apps`, `Tools`) and detailed case studies.
  - **Résumé.pdf**: Print-ready MBA resume with one-click **Download PDF** button.
  - **Winamp**: Retro synth player powered by Web Audio API with live frequency visualizer (no external audio files needed).
  - **Minesweeper**: Classic 9×9 grid with flags, timer, and smiley reset.
  - **Snake.exe**: Retro arcade game with `localStorage` high score and D-pad controls.
  - **Tetris.exe**: Falling-block Tetris with scoring, levels, lines cleared, next-piece preview, `localStorage` high score, keyboard controls, and on-screen touch controls.
  - **Notepad**: Auto-saving scratchpad with `.txt` export.
  - **Guestbook**: Leave a note persisted in `localStorage`.
- **Quick Recruiter View**: Clean, scannable overview of summary, key metrics, all 4 internships, leadership & achievements, education, skills, certifications, all 5 public GitHub projects, and a direct **Download Resume PDF** button.
- **Mobile Optimized & Accessible**:
  - Responsive `100dvh` layout with safe-area support, auto-maximized windows on phones, 3-column touch icon grid, horizontal scrollable Explorer folders, and compact Start Menu/taskbar.
  - Bottom hint pill hidden on mobile so visitors and recruiters discover secrets themselves.
  - Full keyboard navigation (`Tab`, `Enter`/`Space`, `Escape`), ARIA labels/live regions, skip link, and `prefers-reduced-motion` support.

---

## Public Projects Featured

| Project | Category | Links |
|---|---|---|
| **KRUNCH by Nestlé — 3D City** | Creative Tech | [Live Site](https://ayandeep777.github.io/Krunch/) · [GitHub](https://github.com/Ayandeep777/Krunch) |
| **SmartFlow AI Traffic Control** | AI & Analytics | [GitHub](https://github.com/Ayandeep777/SmartFlow-AI-Traffic-Control) |
| **Spider-Man (2002) Critic vs. User NLP** | AI & Analytics | [GitHub](https://github.com/Ayandeep777/spiderman-2002-critic-vs-user-nlp) |
| **V-Guard ClimateCool Dashboard** | Web Apps | [GitHub](https://github.com/Ayandeep777/climatecool-dashboard) |
| **Portfolio XP — 3D Dusk Room** | Creative Tech | [Live Site](https://ayandeep777.github.io/Portfolio/) · [GitHub](https://github.com/Ayandeep777/Portfolio) |

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite 6
- **Styling & Icons**: Custom CSS (Luna Blue XP theme + CRT effects + responsive breakpoints), Lucide React
- **Audio**: Native Web Audio API synthesizer (`src/utils/synthEngine.ts`)
- **Deployment**: GitHub Pages (automated CI/CD via `.github/workflows/deploy.yml`) + SPA configs (`vercel.json`, `public/_redirects`)

---

## Customize & Run Locally

All personal details, experience, projects, posters, playlist tracks, and guestbook entries live in **one file**:

```text
src/data/portfolioConfig.ts
```

Run locally:

```bash
npm install
npm run dev
```

*(On Windows PowerShell where execution policy blocks `npm.ps1`, use `npm.cmd run dev` and `npm.cmd run build`.)*

Build for production:

```bash
npm run build
```

---

## Connect

- **Name**: Ayandeep Maji — MBA Candidate, Indian Institute of Management Jammu
- **Email**: [ayandeepmaji@gmail.com](mailto:ayandeepmaji@gmail.com)
- **Phone**: +91 7797137536
- **LinkedIn**: [linkedin.com/in/ayandeep-maji](https://www.linkedin.com/in/ayandeep-maji/)
- **GitHub**: [github.com/Ayandeep777](https://github.com/Ayandeep777)
- **Live Portfolio**: [ayandeep777.github.io/Portfolio](https://ayandeep777.github.io/Portfolio/)
