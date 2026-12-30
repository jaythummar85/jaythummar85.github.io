<h1 align="center">Jay's Résumé</h1>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-blue.svg?style=flat" alt="License MIT"></a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/three.js-r169-000000?style=flat&logo=three.js&logoColor=white" alt="three.js r169">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite 5">
  <a href="https://about.senbuzy.com/"><img src="https://img.shields.io/badge/live-demo-brightgreen?style=flat" alt="Live Demo"></a>
</p>

<p align="center"><b>Scrolling is the camera move. My résumé, living inside a 3D scene.</b></p>

<p align="center">
  <a href="https://about.senbuzy.com/">Live Demo</a> |
  <a href="#quick-start">Quick Start</a> |
  <a href="#make-it-yours">Make It Yours</a> |
  <a href="#swapping-the-character-model">Swap the Model</a> |
  <a href="#tutorials">Tutorials</a> |
  <a href="#deploy">Deploy</a> |
  <a href="#source-vs-no-code">Source vs No-Code</a> |
  <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://about.senbuzy.com/"><img src="docs/preview.png" alt="The 3D résumé hero: a scroll-driven character model behind the foreground About copy" width="800"></a>
</p>

A scroll-driven personal 3D résumé built on **React Three Fiber + TypeScript**: one fixed 3D background (a character model that reacts to scroll) plus scrollable HTML content in front (About → résumé → works). The camera path is the animation baked into the glb — the scrollbar just wipes through its timeline — with auto-focus depth-of-field and eye-follows-cursor layered on top. It's a pure front-end SPA: `npm run build` gives you a static `dist/` that runs anywhere.

> **Open-source terms (read this first)**
> The **code** is under the **MIT** license (see [`LICENSE`](LICENSE)) — you're welcome to study, reuse, and build on it.
> The **personal content and assets** (name / character model / résumé / works copy / brand logos / social links) are **not covered by MIT** and remain the author's copyright — replace them with your own after forking, see [`NOTICE`](NOTICE).

## What You Get

- An online résumé that films itself: scroll to an entry and the camera pushes to its anchor
- My own character model (export a glb from Blender or intro3d)
- A works gallery with markdown-authored detail pages
- Eye-follows-cursor, auto-focus depth-of-field, Bloom, film grain — a full mood pass

## Repo Layout

| Directory | Contents |
| --- | --- |
| [`web/`](web) | The front-end app (React Three Fiber + TypeScript); every code convention lives here |
| [`blender/`](blender) | The 3D scene source `jay.blend` (character + camera animation + focus anchors) — what you edit before exporting the glb |
| [`tutor/`](tutor) | Fork-it-yourself tutorials (deploy, stickers, eyes, intro3d model export) |
| [`docs/`](docs) | The preview image used by this README |
| [`CLAUDE.md`](CLAUDE.md) [`AGENTS.md`](AGENTS.md) | Conventions for AI coding assistants |
| [`LICENSE`](LICENSE) [`NOTICE`](NOTICE) | License & content notice |

Inside `web/`:

```
web/
  src/
    App.tsx              Canvas + scroll-content assembly, hero About, loading/overlays
    main.tsx             entry
    store.ts             global interaction state (zustand)
    data/
      works.ts           works sections / work list (the works data source)
      workDocs.ts        build-time inlining of content/works/*.md + frontmatter parsing
      focusPoints.ts     timeline focus-anchor list (source of truth for entry count)
    content/works/       work-detail markdown; includes an example.md template
    scene/
      Scene.tsx          3D scene: me.glb character + glb camera animation + scroll / eye-follow
      Env.tsx            env.hdr environment lighting (IBL)
    ui/
      Resume.tsx         résumé timeline (holds personal data)
      Works.tsx          works gallery + detail modal
      LoadingScreen.tsx / NoiseOverlay.tsx / SocialIcons.tsx / ZooopLogo.tsx
  public/
    models/  fonts/  images/  textures/   static assets
  scripts/compress-media.sh                media compression script (ffmpeg, in place)
```

## Tutorials

Step-by-step guides for users who may not code, all in English under [`tutor/`](tutor).

| Tutorial | What it covers |
| --- | --- |
| [① Deploy to GitHub Pages](tutor/deployment-tutorial/1-deploy-to-github-pages.md) | Publish for free at `your-name.github.io/jay-3d-resume/`, all point-and-click |
| [② Deploy to Cloudflare Pages](tutor/deployment-tutorial/2-deploy-to-cloudflare-pages.md) | Free for private repos too, global CDN, easier custom domains |
| [Prep your model in intro3d](tutor/intro3d-model-tutorial/intro3d-model-tutorial.md) | Skip Blender — arrange model and camera in the browser and export `me.glb` (with video) |
| [Eye-follows-cursor](tutor/eye-tracking-tutorial/eye-tracking-tutorial.md) | How the eyes track the mouse, and how to wire it up for your own model (with video) |
| [AI sticker packs](tutor/sticker-tutorial/sticker-tutorial.md) | Batch-generate transparent stickers with AI for the face / scene / web |

## Deploy

```bash
cd web
npm run build    # → dist/
```

`vite.config.ts` sets `base: './'`, so output uses relative paths — `dist/` opens by double-click and can live in any subdirectory (e.g. `example.com/portfolio/`). At runtime public assets are joined with `import.meta.env.BASE_URL`. Deploying is just uploading `dist/` to any static host (GitHub Pages / Cloudflare Pages / Netlify / Vercel / object storage / your own server). The repo ships [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), so pushing to `main` publishes to GitHub Pages automatically.



## Why This Project?

- **Scroll is the camera move:** the camera path is animation baked into the glb, and the scrollbar just wipes its timeline — easier to tune and swap than hand-written camera interpolation.
- **Data-driven:** changing content means editing data files (`Resume.tsx` / `works.ts` / `*.md` / `COPY`), never the 3D code.
- **Dynamic node count:** the number of résumé entries isn't hardcoded — add one to `FOCUS_POINTS` and nodes plus frame ranges adapt.
- **Parameters are just constants:** every tunable is a plain constant at the top of a component; there is no hidden config layer.
- **Fully static:** no backend, no router, no API keys — `dist/` runs anywhere, including inside a subdirectory.
- **Agent-friendly:** [`CLAUDE.md`](CLAUDE.md) / [`AGENTS.md`](AGENTS.md) already spell out the conventions, so Claude Code / Cursor stay on the rails.

## Tech Stack

React 18 · TypeScript · @react-three/fiber · @react-three/drei · @react-three/postprocessing · three · framer-motion · zustand · Vite

