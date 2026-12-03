import { useLanguage } from "./Language";
import "./Dataschool.css";
import Footer from "./Footer";
import ProjectContribution from "./ProjectContribution";
import Navbar from "./Navbar";
import Cursor from "./Cursor";
import { useEffect, useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import ScrollWordReveal from "./ScrollWordReveal";

import { projectHeroes } from "./projectHeroes";
import DataschoolImg1 from "./assets/DataschoolImg1.png";
import DataschoolImg2 from "./assets/DataschoolImg2.png";
import DataschoolImg3 from "./assets/DataschoolImg3.png";
import DataschoolImg4 from "./assets/DataschoolImg4.png";

export default function Dataschool() {
  const { language, t } = useLanguage();
  const heroRef = useRef(null);
  const revealRootRef = useRef(null);
  useScrollReveal(revealRootRef);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // HERO CINEMATIC SCROLL MORPH
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight;
      const progress = 1 - Math.min(Math.max(rect.top / start, 0), 1);

      const width = 1080 + (window.innerWidth - 1080) * progress;
      const height = 849 + (window.innerHeight - 849) * progress;
      const radius = 24 * (1 - progress);
      const scale = 0.82 + (1 - 0.82) * progress;

      el.style.width = `${width}px`;
      el.style.height = `${height}px`;
      el.style.borderRadius = `${radius}px`;
      el.style.transform = `scale(${scale})`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const title = " DATA SCHOOL";

  return (
    <div className="dataschool" ref={revealRootRef}>
      <Cursor />
      <Navbar />

      {/* ── HERO TITLE — mask reveal letter by letter ── */}
     <h1 className="dataschool__title">
  {title.split("").map((char, i) => (
     <span
    key={i}
    className={`dataschool__title-letter ${char === " " ? "dataschool__title-space" : ""}`}
  >
    <span style={{ animationDelay: `${i * 0.03}s` }}>
      {char === " " ? "\u00A0" : char}
    </span>
  </span>
  ))}
</h1>

      {/* ── HERO ── */}
      <section className="dataschool__hero-section">
        <div className="dataschool__hero-img" ref={heroRef}>
          <img {...projectHeroes["/dataschool"]} fetchPriority="high" alt={t("Dataschool-hero", "Data School төслийн нүүр зураг")} />
        </div>
      </section>

      {/* ── DESCRIPTION ── */}
      <div className="dataschool__desc">
        <div className="dataschool__desc-left" data-reveal="text">
          <h2 className="dataschool__headline">
            <span className="hl-sans">{t("Think in", "Өгөгдлөөр")}</span>
            <br />
            <em className="hl-serif">{t("Data.", "сэтгэе.")}</em>
          </h2>
        </div>
        <div className="dataschool__desc-right">
          <ScrollWordReveal key={language}>
            <strong>{t("Dataschool  App", "Data School")}</strong>{t(" is a modern learning platform designed to make data and AI education accessible to everyone. It brings together expert-led courses, practical projects, and career-focused learning paths in one unified ecosystem.", " нь өгөгдөл, хиймэл оюуны сургалтыг хүн бүрд хүртээмжтэй болгох цахим платформ юм. Мэргэжилтнүүдийн заадаг хичээл, практик төсөл, ажил мэргэжилд чиглэсэн сургалтын хөтөлбөрүүдийг нэг дор багтаадаг.")}
          </ScrollWordReveal>
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="ds_grid">
        <div className="ds_grid-item ds_grid-item--full-top" data-reveal="image">
          <img src={DataschoolImg1} loading="lazy" decoding="async" alt={t("Dataschool branding showcase layout", "Data School брэндийн загвар")} />
        </div>
        <div className="ds_grid-item ds_grid-item--left" data-reveal="image" style={{ "--reveal-delay": "90ms" }}>
          <img src={DataschoolImg2} loading="lazy" decoding="async" alt={t("Dataschool app interface", "Data School аппын интерфэйс")} />
        </div>
        <div className="ds_grid-item ds_grid-item--right" data-reveal="image" style={{ "--reveal-delay": "180ms" }}>
          <img src={DataschoolImg3} loading="lazy" decoding="async" alt={t("Dataschool feature showcase", "Data School аппын боломжууд")} />
        </div>
        <div className="ds_grid-item ds_grid-item--full-bottom" data-reveal="image" style={{ "--reveal-delay": "270ms" }}>
          <img src={DataschoolImg4} loading="lazy" decoding="async" alt={t("Dataschool user experience", "Data School хэрэглэгчийн туршлага")} />
        </div>
      </div>

      <ProjectContribution classPrefix="dataschool">
        {t(
          "I set out to bring contemporary design patterns to Data School’s online learning platform. With data analysis and data science evolving rapidly, I worked to understand what learners and the client needed and used those insights to shape the design.",
          "Онлайн сургалтын платформд орчин үеийн шинэлэг загваруудыг шингээж ажиллахыг зорьсон. Дата анализ, шинжлэх ухаан үсрэнгүй хөгжиж буй энэ үед харилцагч болон захиалагч талын хүсэлтийг ойлгож дизайныг гаргасан."
        )}
      </ProjectContribution>

      <Footer />
    </div>
  );
}