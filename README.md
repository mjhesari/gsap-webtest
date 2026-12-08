# MJ Hesari — 3D Scrollytelling Portfolio

A Next.js + React Three Fiber portfolio built around one narrative: two
structures — backend and frontend — form on opposite sides of the scene
as you scroll, then converge into a single glowing core (the "MJ" story
climax), from which projects and contact links emerge.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and scroll.

## How it's wired

- `lib/scrollState.ts` — a plain mutable object (not React state) holding
  scroll progress from 0 to 1. The 3D scene reads it every frame inside
  `useFrame`, so scrolling never triggers a React re-render — it stays
  smooth at 60fps.
- `lib/story.ts` — single source of truth for the 7 chapters: each has a
  `[start, end]` range on the 0–1 scroll timeline. Both the HTML text
  overlay (`app/page.tsx`) and the 3D components read these ranges, so
  the story and the visuals can never drift out of sync.
- `components/ScrollTracker.tsx` — listens to the real page scroll and
  writes into `scrollState.progress`.
- `components/Scene.tsx` — the fixed full-viewport `<Canvas>` sitting
  behind the HTML content (`position: fixed; z-index: -10`).
- `components/BackendStructure.tsx` / `FrontendStructure.tsx` — the two
  halves of the story, entering from opposite sides and collapsing into
  the core during the "convergence" chapter.
- `components/Core.tsx` — the climax: the glowing icosahedron the two
  halves merge into, plus orbiting satellites that appear later to
  represent projects.
- `components/CameraRig.tsx` — moves the camera through a set of
  keyframes mapped to scroll progress.

## Customize

- Edit chapter copy, tags and ranges in `lib/story.ts`.
- Edit real project links in `components/ProjectCard.tsx` (`app/page.tsx`
  currently links out to mj-hesari.netlify.app — replace with individual
  project cards once you have case studies).
- The only accent color is `#4f7cff`, used sparingly on purpose to keep
  the minimal/professional feel. Change it in `Core.tsx`,
  `ChapterBlock.tsx` and `ProjectCard.tsx`.
