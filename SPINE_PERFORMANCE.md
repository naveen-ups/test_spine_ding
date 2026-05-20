# Spine Runtime Performance Integration

## Overview

This project integrates **6 official Spine 4.3 Runtime examples** as a render
performance benchmark system inside the casino lobby.

## Integrated Examples

| Character  | File                  | Complexity | Animations                                    |
|------------|-----------------------|-----------|-----------------------------------------------|
| Spineboy   | `spineboy-pro.json`   | Medium    | aim, death, hoverboard, idle, jump, portal, run |
| Alien      | `alien-ess.json`      | Medium    | death, hit, jump, run                         |
| Dragon     | `dragon-ess.json`     | Heavy     | flying  *(6 texture pages)*                   |
| Hero       | `hero-ess.json`       | Medium    | attack, crouch, fall, idle, jump, run, walk   |
| Owl        | `owl-pro.json`        | Light     | blink, down, idle, left, right, up            |
| Raptor     | `raptor-pro.json`     | Medium    | gun-grab, gun-holster, jump, roar, walk       |

Assets location: `public/assets/spine/examples/<name>/`

## Performance Dashboard

Click the **⚡ PERF** button in the header to open the dashboard.

### Features
- **Live FPS counter** — real rAF-based measurement, updated every 500ms
- **FPS sparkline** — 30-second rolling chart with 60fps/30fps guide lines  
- **Per-skeleton load time** — measured from `Assets.load()` start to `Spine.from()` ready
- **Average / Min FPS** — rolling window stats
- **Total load time** — time until all 6 skeletons are loaded
- **Animation switcher** — click any animation name per card to swap live
- **Stress multiplier** — render 1–4 instances of each skeleton simultaneously
  - ×1 = 6 canvases  
  - ×4 = 24 canvases (GPU stress test)

## New Files

```
src/
  spine/
    SpineRuntimeStage.tsx       ← Pixi loader for runtime example skeletons
    animationConfig.ts          ← Updated with SPINE_RUNTIME_EXAMPLES registry
  components/
    SpinePerformanceDashboard.tsx ← Full perf dashboard UI

public/assets/spine/examples/
  spineboy/   alien/   dragon/   hero/   owl/   raptor/
```

## Usage

```tsx
import { SpineRuntimeStage } from "./spine/SpineRuntimeStage";

<SpineRuntimeStage
  exampleId="spineboy"
  animation="run"
  scale={0.8}
  onLoaded={(ms) => console.log(`Loaded in ${ms}ms`)}
/>
```

## Running

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build
```
