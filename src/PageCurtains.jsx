import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Routes, useLocation } from "react-router-dom";
import { animate } from "motion/mini";
import { preloadProjectHero } from "./projectHeroes";

const covered = "polygon(0 0, 100% 0, 100% 100%, 0 100%)";
const below = "polygon(0 100%, 100% 112%, 100% 100%, 0 100%)";
const above = "polygon(0 0, 100% 0, 100% 0, 0 -12%)";

export default function PageCurtains({ children }) {
  const location = useLocation();
  const [visibleLocation, setVisibleLocation] = useState(location);
  const visiblePath = useRef(location.pathname);
  const curtainRef = useRef(null);

  useLayoutEffect(() => {
    const curtain = curtainRef.current;

    if (
      visiblePath.current === location.pathname ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof curtain.animate !== "function" ||
      !CSS.supports("clip-path", covered)
    ) {
      visiblePath.current = location.pathname;
      setVisibleLocation(location);
      return;
    }

    preloadProjectHero(location.pathname);

    let cancelled = false;
    let animation;
    curtain.hidden = false;

    const swapPage = () => {
      visiblePath.current = location.pathname;
      flushSync(() => setVisibleLocation(location));
    };

    async function runTransition() {
      try {
        animation = animate(curtain, { clipPath: [below, covered] }, {
          duration: 0.3,
          ease: [0.55, 0, 0.35, 1],
        });
        await animation.finished;
        if (cancelled) return;

        swapPage();
        animation = animate(curtain, { clipPath: [covered, above] }, {
          duration: 0.4,
          ease: [0.45, 0, 0.2, 1],
        });
        await animation.finished;
      } catch {
        if (!cancelled) swapPage();
      } finally {
        if (!cancelled) curtain.hidden = true;
      }
    }

    runTransition();

    return () => {
      cancelled = true;
      animation?.cancel();
      curtain.hidden = true;
    };
  }, [location]);

  return (
    <>
      <Routes location={visibleLocation}>{children}</Routes>
      <div className="page-curtain" ref={curtainRef} aria-hidden="true" hidden />
    </>
  );
}
