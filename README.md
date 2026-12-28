# Swastik Sharma

A one-page portfolio built with React, TypeScript, Vite, GSAP, Framer Motion and Lenis.

Use Node.js 24 and run `npm ci` followed by `npm run dev`. Run `npm run build` to check types and generate the static site. Use `npm run preview` to inspect that build.

Edit copy, project links and contact details in `src/content.ts`. The email and LinkedIn controls become active when real values replace their bracketed placeholders. The colour palette lives in `src/style.css`. The portrait component reuses one ink drawing for the animated chalk rays and the colour reveal so the pose stays fixed.

The SVG badges in `public/icons` come from [Skill Icons](https://github.com/tandpfun/skill-icons) via Iconify. Their MIT license is included in that folder. A project's optional `thumbnail` loads on its card. Its full-size `image` opens in the preview.

The Certifications section uses Embla to scroll automatically while in view. Add each certificate's full image and smaller card preview to `public/certificates`, then add its entry in `certifications.items` in `src/content.ts`. Dates refer to the event month. The row supports touch, keyboard controls, and reduced motion.

Pushes to main deploy the contents of dist to GitHub Pages. The repository path is set in `vite.config.ts`.
