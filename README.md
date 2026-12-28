# Swastik Sharma

A one-page portfolio built with React, TypeScript, Vite, GSAP and Lenis.

Use Node.js 24 and run `npm ci` followed by `npm run dev`. Run `npm run build` to check types and generate the static site. Use `npm run preview` to inspect that build.

Edit copy, project links and contact details in `src/content.ts`. The email and LinkedIn controls become active when real values replace their bracketed placeholders. The colour palette lives in `src/style.css`. The portrait component reuses one ink drawing for the animated chalk rays and the colour reveal so the pose stays fixed.

Pushes to main deploy the contents of dist to GitHub Pages. The repository path is set in `vite.config.ts`.
