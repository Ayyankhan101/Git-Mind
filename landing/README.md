# Git-Mind landing page

A standalone marketing page for Git-Mind, built with Vite, React, TypeScript and Tailwind v4, using
[React Bits](https://reactbits.dev) components (Aurora, SplitText, SpotlightCard, CountUp, LogoLoop, Magnet,
StarBorder, AnimatedContent, ShinyText, ClickSpark).

It is independent of `frontend/` (the app) and `backend/`; nothing else in the repo imports it.

```bash
cd landing
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then builds to dist/
```

- **Content** lives in `src/App.tsx` (feature list, stats, steps, links). Numbers come from the main README.
- **Palette** follows `design-system/` (Midnight Studio: `#08090e` base, `#7c6fe0` accent) and is defined in `src/index.css`.
- **Background art** is a generated commit-graph scene in `public/bg/*.svg`, blurred in CSS by the `BgImage` component.
- **Motion** respects `prefers-reduced-motion`: Aurora is not mounted, click sparks are off, and reveals render as plain elements.
- Component sources in `src/components/` are copied from React Bits (`https://reactbits.dev/r/<Name>-TS-TW.json`).
