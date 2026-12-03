import { useLanguage } from "./Language";
import "./Letsread.css";
import Footer from "./Footer";
import ProjectContribution from "./ProjectContribution";
import Navbar from "./Navbar";
import Cursor from "./Cursor";
import { useEffect, useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import ScrollWordReveal from "./ScrollWordReveal";

import { projectHeroes } from "./projectHeroes";
import LetsreadImg1 from "./assets/LetsreadImg1.png";
import LetsreadImg2 from "./assets/LetsreadImg2.png";
import LetsreadImg3 from "./assets/LetsreadImg3.png";
import LetsreadImg4 from "./assets/LetsreadImg4.png";

export default function Letsread() {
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

  const title = " LET'S READ";

  return (
    <div className="lr" ref={revealRootRef}>
      <Cursor />
      <Navbar />

      {/* ── HERO TITLE — mask reveal letter by letter ── */}
     <h1 className="lr__title">
  {title.split("").map((char, i) => (
    <span
    key={i}
    className={`lr__title-letter ${char === " " ? "lr__title-space" : ""}`}
  >
    <span style={{ animationDelay: `${i * 0.03}s` }}>
      {char === " " ? "\u00A0" : char}
    </span>
  </span>
  ))}
</h1>

      {/* ── HERO ── */}
      <section className="lr__hero-section">
        <div className="lr__hero-img" ref={heroRef}>
          <img {...projectHeroes["/letsread"]} fetchPriority="high" alt={t("Letsread-hero", "Let’s Read төслийн нүүр зураг")} />
        </div>
      </section>

      {/* ── DESCRIPTION ── */}
      <div className="lr__desc">
        <div className="lr__desc-left" data-reveal="text">
          <h2 className="lr__headline">
            <span className="hl-sans">{t("Connect, Create,", "Холбогдож, бүтээж,")}</span>
            <br />
            <em className="hl-sans">{t("Read, Thrive.", "уншиж, хөгжье.")}</em>
          </h2>
        </div>
        <div className="lr__desc-right">
          <ScrollWordReveal key={language}>
            <strong>{t("Let's Read", "Let’s Read")}</strong>{t(" is a digital learning platform designed to support children's reading and literacy development. It brings together engaging stories, educational books, and interactive learning experiences in one safe and accessible environment.", " нь хүүхдийн унших, бичиг үсгийн чадварыг хөгжүүлэх цахим сургалтын платформ юм. Сонирхолтой өгүүллэг, танин мэдэхүйн ном, интерактив сургалтын материалыг аюулгүй, ашиглахад хялбар орчинд нэгтгэдэг.")}
          </ScrollWordReveal>
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="lr__grid">
        <div className="lr__grid-item lr__grid-item--full-top" data-reveal="image">
          <img src={LetsreadImg1} loading="lazy" decoding="async" alt={t("Letsread branding showcase layout", "Let’s Read брэндийн загвар")} />
        </div>
        <div className="lr__grid-item lr__grid-item--right" data-reveal="image" style={{ "--reveal-delay": "90ms" }}>
          <img src={LetsreadImg2} loading="lazy" decoding="async" alt={t("Letsread app interface", "Let’s Read аппын интерфэйс")} />
        </div>
        <div className="lr__grid-item lr__grid-item--left-tall" data-reveal="image" style={{ "--reveal-delay": "180ms" }}>
          <img src={LetsreadImg3} loading="lazy" decoding="async" alt={t("Letsread feature showcase", "Let’s Read аппын боломжууд")} />
        </div>
        <div className="lr__grid-item lr__grid-item--right-bottom" data-reveal="image" style={{ "--reveal-delay": "270ms" }}>
          <img src={LetsreadImg4} loading="lazy" decoding="async" alt={t("Letsread user experience", "Let’s Read хэрэглэгчийн туршлага")} />
        </div>
      </div>

      <ProjectContribution classPrefix="lr">
        {t(
          "I joined Phase 2 of Let’s Read, a children’s reading platform, when I was working at Procraft. We introduced Pathway to help children build a reading habit and explored how game mechanics could make the experience more engaging. I enjoyed designing from a young child’s perspective, and working with an international client added another dimension to the project.",
          "Let's read хүүхдийн ном унших платформын хүрээнд Procraft компанид ажиллаж байхдаа Phase 2 дээр орж ажилласан. Энэ төслийн хүрээнд ном унших дадал суулгах Pathway гэх зүйлийг шинээр оруулж ирсэн бөгөөд илүү Gamified experience-г оруулж өгөхийг зорьсон. Бага насны хүүхдийн сэтгэхүйгээр харж дизайн гаргах маш сонирхолтой байсан. Мөн төслийн захиалагч тал нь гадны байгууллага байсан тул илүү сонирхолтой болгосон."
        )}
      </ProjectContribution>

      <Footer />
    </div>
  );
}