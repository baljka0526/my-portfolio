import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
} from "react";

function wrapWords(children, nextWordIndex) {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((part) => {
        if (!part.trim()) return part;

        const index = nextWordIndex();
        return (
          <span className="scroll-word-reveal__word" key={index}>
            {part}
          </span>
        );
      });
    }

    if (isValidElement(child)) {
      return cloneElement(child, {
        children: wrapWords(child.props.children, nextWordIndex),
      });
    }

    return child;
  });
}

export default function ScrollWordReveal({ children, className = "" }) {
  const paragraphRef = useRef(null);
  let wordIndex = 0;

  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const words = paragraph.querySelectorAll(".scroll-word-reveal__word");
    let revealedCount = 0;
    let frameId = null;

    const updateReveal = () => {
      frameId = null;
      const { top } = paragraph.getBoundingClientRect();
      const start = window.innerHeight * 0.82;
      const end = window.innerHeight * 0.22;
      const progress = Math.min(1, Math.max(0, (start - top) / (start - end)));
      const nextCount = Math.ceil(progress * words.length);

      for (let i = revealedCount; i < nextCount; i += 1) {
        words[i].classList.add("is-word-revealed");
      }
      for (let i = nextCount; i < revealedCount; i += 1) {
        words[i].classList.remove("is-word-revealed");
      }
      revealedCount = nextCount;
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateReveal);
    };

    updateReveal();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <p
      className={`scroll-word-reveal scroll-word-reveal--active ${className}`.trim()}
      ref={paragraphRef}
    >
      {wrapWords(children, () => wordIndex++)}
    </p>
  );
}
