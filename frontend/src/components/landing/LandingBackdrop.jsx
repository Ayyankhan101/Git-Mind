import React, { useEffect, useState } from "react";
import Aurora from "./react-bits/Aurora";

/* Resolve the active theme's accent colours to concrete values. Aurora
   parses its colour stops in JS (a canvas probe), which cannot see
   `var(--x)`, so read them from the computed style and re-read whenever
   themeLoader flips `data-theme` on <html>. */
function readStops() {
  const cs = getComputedStyle(document.documentElement);
  const pick = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return [
    pick("--primary-hover", "#8b7fe8"),
    pick("--primary", "#7c6fe0"),
    pick("--info", "#60a5fa"),
  ];
}

function useThemeStops() {
  const [stops, setStops] = useState(readStops);
  useEffect(() => {
    // Keep the previous array when nothing changed so Aurora does not
    // re-run its colour probe for no reason.
    const update = () =>
      setStops((prev) => {
        const next = readStops();
        return prev.join() === next.join() ? prev : next;
      });
    const root = document.documentElement;
    // themeLoader sets data-theme first and imports the theme stylesheet
    // afterwards, so the attribute flip alone would read stale tokens.
    // "theme-applied" fires once the CSS has actually loaded.
    const mo = new MutationObserver(update);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    root.addEventListener("theme-applied", update);
    // Covers a theme that finished loading before this effect subscribed.
    update();
    return () => {
      mo.disconnect();
      root.removeEventListener("theme-applied", update);
    };
  }, []);
  return stops;
}

/* Hero glow. WebGL context creation can fail; Aurora bails out quietly and
   the page's ErrorBoundary covers anything else, so this is purely
   decorative and never blocks the hero. */
export function HeroAurora() {
  const stops = useThemeStops();
  return (
    <div className="lp-hero-aurora" aria-hidden="true">
      <Aurora
        colorStops={stops}
        amplitude={1.1}
        blend={0.6}
        speed={0.5}
        brightness={1.2}
      />
    </div>
  );
}

/* Static, CSS-blurred commit-graph artwork (public/bg/*.svg). Pure image
   layers, so they stay on for reduced-motion users. */
export function BgImage({ name, className = "" }) {
  return (
    <img
      src={`${process.env.PUBLIC_URL || ""}/bg/${name}.svg`}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`lp-bg ${className}`.trim()}
    />
  );
}
