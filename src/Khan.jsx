import { useLanguage } from "./Language";
import "./Khan.css";
import Footer from "./Footer";
import ProjectContribution from "./ProjectContribution";
import Navbar from "./Navbar";
import Cursor from "./Cursor";
import { useEffect, useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import ScrollWordReveal from "./ScrollWordReveal";

import { projectHeroes } from "./projectHeroes";
import KhanImg1 from "./assets/KhanImg1.png";
import KhanImg2 from "./assets/KhanImg2.png";
import KhanImg3 from "./assets/KhanImg3.png";
import KhanImg4 from "./assets/KhanImg4.png";

export default function Khan() {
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

  const title = t("KHAN BANK", "ХААН БАНК");

  return (
    <div className="khan" ref={revealRootRef}>
      <Cursor />
      <Navbar />

      {/* ── HERO TITLE — mask reveal letter by letter ── */}
     <h1 className="khan__title">
  {title.split("").map((char, i) => (
     <span
    key={i}
    className={`khan__title-letter ${char === " " ? "khan__title-space" : ""}`}
  >
    <span style={{ animationDelay: `${i * 0.03}s` }}>
      {char === " " ? "\u00A0" : char}
    </span>
  </span>
  ))}
</h1>

      {/* ── HERO ── */}
      <section className="khan__hero-section">
        <div className="khan__hero-img" ref={heroRef}>
          <img {...projectHeroes["/khan"]} fetchPriority="high" alt={t("Khan-hero", "ХААН Банк төслийн нүүр зураг")} />
        </div>
      </section>

      {/* ── DESCRIPTION ── */}
      <div className="khan__desc">
        <div className="khan__desc-left" data-reveal="text">
          <h2 className="khan__headline">
            <span className="hl-sans">{t("Growing", "Хамтдаа")}</span>
            <br />
            <em className="hl-sans">{t("Together.", "өсөж хөгжье.")}</em>
          </h2>
        </div>
        <div className="khan__desc-right">
          <ScrollWordReveal key={language}>
            <strong>{t("Khan Bank App", "ХААН Банкны апп")}</strong>{t(" is a modern digital banking platform built to make everyday finance seamless, secure, and accessible. It brings together banking, payments, savings, lending, lifestyle services, and smart digital experiences into one intuitive ecosystem designed for speed, convenience, and personalized financial management.", " нь өдөр тутмын санхүүгийн үйлчилгээг хялбар, аюулгүй, хүртээмжтэй болгох дижитал банкны платформ юм. Банкны үйлчилгээ, төлбөр, хадгаламж, зээл болон өдөр тутмын бусад үйлчилгээг нэг дор нэгтгэж, санхүүгээ өөрийн хэрэгцээнд нийцүүлэн хурдан, хялбар удирдах боломж олгодог.")}
          </ScrollWordReveal>
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="khan__grid">
        <div className="khan__grid-item khan__grid-item--top-left" data-reveal="image">
          <img src={KhanImg1} loading="lazy" decoding="async" alt={t("Khan branding showcase layout", "ХААН Банк брэндийн загвар")} />
        </div>
        <div className="khan__grid-item khan__grid-item--top-right" data-reveal="image" style={{ "--reveal-delay": "90ms" }}>
          <img src={KhanImg2} loading="lazy" decoding="async" alt={t("Khan app interface", "ХААН Банк аппын интерфэйс")} />
        </div>
        <div className="khan__grid-item khan__grid-item--full-middle" data-reveal="image" style={{ "--reveal-delay": "180ms" }}>
          <img src={KhanImg3} loading="lazy" decoding="async" alt={t("Khan feature showcase", "ХААН Банк аппын боломжууд")} />
        </div>
        <div className="khan__grid-item khan__grid-item--full-bottom" data-reveal="image" style={{ "--reveal-delay": "270ms" }}>
          <img src={KhanImg4} loading="lazy" decoding="async" alt={t("Khan user experience", "ХААН Банк хэрэглэгчийн туршлага")} />
        </div>
      </div>

      <ProjectContribution classPrefix="khan">
        {t(
          "With over two million customers, Khan Bank is one of Mongolia’s largest banks. Designing for such a broad customer base challenged me to create interfaces that worked for people with different needs and to pay close attention to accessibility. I also introduced the bank’s first design system, which helped both design and engineering teams work much faster.",
          "Хаан Банк нь Монголын томоохон банкуудын нэг бөгөөд одоогоор 2 сая гаруй харилцагчтай. Томоохон хэмжээний харилцагчийн сегменттэй тул илүү General дизайн гаргах, хүртээмжтэй байдал дээр анхаарах гэх мэт сорилттой тулгарсан. Мөн анх удаа банканд Дизайн системийг оруулж өгсөн бөгөөд үүний үндсэнд дизайн болон хөгжүүлэлтийн хурд маш ихээр хурдассан."
        )}
      </ProjectContribution>

      <Footer />
    </div>
  );
}