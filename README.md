# Portfolio XP

An interactive 3D dusk bedroom + Windows XP desktop portfolio inspired by [`lefotugrapher/kayzee-xp`](https://github.com/lefotugrapher/kayzee-xp).

## Features

- **3D Dusk Bedroom (Three.js)**
  - Smooth camera push-in zoom into the CRT monitor when clicked
  - Personalized yellow sticky note via URL route `/hi/<company>` (e.g. `/hi/Acme-Corp`)
  - Interactive props with a **Secrets Counter** (`0/5`):
    - **Desk Lamp**: toggles warm room lighting on/off
    - **Boombox**: plays/pauses live Web Audio lo-fi synthesizer music
    - **Wall Posters**: open full-size poster story modals
    - **Conference Lanyard**: opens your Résumé on the desktop
    - **Coffee Mug**: hidden late-night fuel secret
  - Top HUD with **Recruiter View** and **Enter Desktop** bypass buttons
- **Windows XP Luna Desktop**
  - Draggable, minimizable, maximizable windows with z-index layering
  - Start Menu, live clock taskbar, CRT scanline toggle, and "Step Back to Room" button
  - **My Projects** Explorer with category folders and case-study detail pages
  - **Résumé.pdf** reader with Print / Save PDF support
  - **Winamp** music player with real-time Web Audio synth & live frequency visualizer
  - **Minesweeper** (classic 9×9, flags, timer, smiley reset)
  - **Snake.exe** arcade game with local high-score tracking & on-screen D-pad
  - **Notepad** with local auto-save and `.txt` export
  - **Guestbook** & Contact form persisted in `localStorage`
- **Quick Recruiter Mode**: Clean, scannable overview of your bio, metrics, projects, experience, and skills without entering the 3D simulation.

## Customize Your Details

Edit **one file**: [`src/data/portfolioConfig.ts`](src/data/portfolioConfig.ts) to update your name, bio, role, email, links, projects, experience, education, wall posters, music playlist, and guestbook seed messages.

## Run Locally

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd run dev` or `npm.cmd run build`.
