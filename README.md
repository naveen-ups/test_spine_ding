# DING DING — Casino Lobby (React + spine-pixi-v8)

Standalone Vite + React + TypeScript clone of the DING DING casino lobby UI, with Spine animations rendered via PixiJS v8 (`@esotericsoftware/spine-pixi-v8`).

## Run

```bash
npm install      # or: bun install / pnpm install
npm run dev
```

Open http://localhost:5173

## Spine assets

The demo bundles the official **Spineboy** sample skeleton:

- `public/assets/spine/spineboy-pro.json`
- `public/assets/spine/spineboy-pma.atlas`
- `public/assets/spine/spineboy-pma.png`

Swap these with your own exported `.json` + `.atlas` + `.png` from the Spine editor and update the alias names in `src/spine/SpineStage.tsx` to use your own animations (`portal`, `run`, `idle`, etc.).

## Structure

```
casino-lobby/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/assets/spine/    # .json .atlas .png live here
└── src/
    ├── main.tsx
    ├── App.tsx             # Lobby layout: header, ticker, sidebar, grid, hot games, jackpot, bottom bar
    ├── styles.css          # All visual styling + keyframe animations
    └── spine/SpineStage.tsx# Reusable PixiJS canvas hosting a Spine skeleton
```

## Performance notes

`SpineStage` caches assets through `pixi.js`'s `Assets` registry so multiple instances re-use the same atlas/skeleton GPU resources. Each canvas runs its own Pixi `Application` — for many simultaneous spines, consider mounting one shared `Application` and adding multiple `Spine` instances to the same stage.
