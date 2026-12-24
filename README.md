# Vidhwan Labs — Role Screens Preview

Interactive UI preview built with **React 19 + Vite + Tailwind CSS** for five role views (**Student**, **Subject Teacher**, **Class Teacher**, **School Admin**, and **Parent**) across Grades 6–10.

## What's Included

- **Dynamic active grade:** Switch between Grades 6–10 and apply it across all five role previews.
- **Review Studio labels:** Provenance tags including `"AI-prepared, not yet teacher-reviewed"` and `"Not textbook-verified"` (with source attribution).
- **Safety & support refusals:** Caring refusal messages keyed by refusal code (for example, `UNCLEAR_PHOTO`).
- **Photo question flow:** Guided **Ask with a photo** experience.
- **Hero  Notebook:** Autonomous 3D interactiion in `src/App.jsx` (`NotebookStage`) and `src/index.css` (`notebookAutoRotate`) with `prefers-reduced-motion` support.
- **Brand assets:** Vidhwan Labs SVG lockups, mark, and favicon under `public/logos/`.

## Run Locally

Requires **Git**, **Node.js (18+)**, and **pnpm**.

```bash
git clone [https://github.com/NVS150905/Vidhwan_BuildRoleScreens.git](https://github.com/NVS150905/Vidhwan_BuildRoleScreens.git)
cd Vidhwan_BuildRoleScreens
pnpm install
pnpm dev
```

Open `http://localhost:8443/` (or the local URL printed in your terminal).
