# Vidhwan Labs — Role Screens Preview

Interactive UI preview for the five role views (**Student**, **Subject Teacher**, **Class Teacher**, **School Admin**, and **Parent**) across **Grades 6–10**.

## What is included

- Dynamic **Active grade** setting (`Grade 6` to `Grade 10`) applied across all five role previews
- **Review Studio** with content labels: `"AI-prepared, not yet teacher-reviewed"` and `"Not textbook-verified"` (with source)
- **Safety & support** caring-refusal messages by refusal code (such as `UNCLEAR_PHOTO`)
- **Photo question** flow (`Ask with a photo`)
- Vidhwan Labs SVG brand lockups, mark, and favicon in `public/logos/`

## Run locally

Requires **Git**, **Node.js** (18+), and **pnpm**.

```bash
git clone https://github.com/NVS150905/Vidhwan_BuildRoleScreens.git
cd Vidhwan_BuildRoleScreens
npm install -g pnpm
pnpm install
pnpm dev
```

Open `http://localhost:8443/` (or the local URL printed in your terminal).
