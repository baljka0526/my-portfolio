import { Fragment, useEffect, useRef } from "react";
import Navbar from "./Navbar";
import "./Hero.css";

const bio =
  "I design products people trust. As a UX Designer with expertise in business, finance, and digital innovation, I create experiences that balance user needs with business growth. From banking apps to AI products, I focus on turning complexity into clarity.";

function ScrollWordReveal({ text }) {
  const paragraphRef = useRef(null);
  const words = text.split(/\s+/);

  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const wordElements = paragraph.querySelectorAll(".hero__bio-word");
    let revealedCount = 0;
    let frameId = null;

    const updateReveal = () => {
      frameId = null;
      const { top } = paragraph.getBoundingClientRect();
      const start = window.innerHeight * 0.82;
      const end = window.innerHeight * 0.22;
      const progress = Math.min(1, Math.max(0, (start - top) / (start - end)));
      const nextCount = Math.ceil(progress * wordElements.length);

      for (let i = revealedCount; i < nextCount; i += 1) {
        wordElements[i].classList.add("is-word-revealed");
      }
      for (let i = nextCount; i < revealedCount; i += 1) {
        wordElements[i].classList.remove("is-word-revealed");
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
    <p className="hero__bio" ref={paragraphRef}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="hero__bio-word">{word}</span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </p>
  );
}

export default function Hero() {
  return (
    <div className="port">
      <div className="noise" aria-hidden="true" />

      <Navbar />

      {/* ── Hero top: text + stacked badges ── */}
      <div className="hero__top">
        <div className="hero__text">
          <div className="hero__greeting">
            <span className="hero__greeting-text">hi, I'm Baljka</span>
            <span className="hero__greeting-wave" aria-hidden="true">👋</span>
          </div>
          <h1 className="hero__headline">
            <span className="hl-sans">Digital Experience </span><br />
            <em className="hl-serif">Creator</em>
          </h1>
        </div>

        {/* Stacked badges — purple behind, orange on top; hover fans them out */}
        <div className="badge-stack" role="group" aria-label="Availability status">
          <div className="badge badge--purple">
            <span className="badge__label">Not so sure? Let's talk</span>
          </div>
          <div className="badge badge--orange">
            <span className="badge__label">Open to work! Let's collab</span>
          </div>
        </div>
      </div>

      {/* ── About gradient block ── */}
      <div className="hero__about">
        <ScrollWordReveal text={bio} />
        <p className="hero__sub" data-reveal="text">Creating Meaning</p>
      </div>
    </div>
  );
}