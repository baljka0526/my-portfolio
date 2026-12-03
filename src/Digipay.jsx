import { useLanguage } from "./Language";
import "./Digipay.css";
import Footer from "./Footer";
import ProjectContribution from "./ProjectContribution";
import Navbar from "./Navbar";
import Cursor from "./Cursor";
import { useEffect, useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import ScrollWordReveal from "./ScrollWordReveal";

import { projectHeroes } from "./projectHeroes";
import digipayImg1 from "./assets/digipay-img1.png";
import digipayImg2 from "./assets/digipay-img2.png";
import digipayImg3 from "./assets/digipay-img3.png";
import digipayImg4 from "./assets/digipay-img4.png";

export default function Digipay() {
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

  const title = "DIGIPAY";

  return (
    <div className="dp" ref={revealRootRef}>
      <Cursor />
      <Navbar />

      {/* ── HERO TITLE — mask reveal letter by letter ── */}
     <h1 className="dp__title">
  {title.split("").map((char, i) => (
    <span key={i} className="dp__title-letter">
      <span style={{ animationDelay: `${i * 0.03}s` }}>{char}</span>
    </span>
  ))}
</h1>

      {/* ── HERO ── */}
      <section className="dp__hero-section">
        <div className="dp__hero-img" ref={heroRef}>
          <img {...projectHeroes["/digipay"]} fetchPriority="high" alt={t("Digipay hero", "Digipay төслийн нүүр зураг")} />
        </div>
      </section>

      {/* ── DESCRIPTION ── */}
      <div className="dp__desc">
        <div className="dp__desc-left" data-reveal="text">
          <h2 className="dp__headline">
            <span className="hl-sans">{t("Built to", "Удаан хэрэглэхээр")}</span>
            <br />
            <em className="hl-serif">{t("Last.", "бүтээв.")}</em>
          </h2>
        </div>
        <div className="dp__desc-right">
          <ScrollWordReveal key={language}>
            <strong>{t("Digi Pay", "Digipay супер апп")}</strong>{t(" is a next-generation Mongolian superapp designed to simplify everyday financial life through one connected digital ecosystem. It combines payments, banking, lifestyle services, and mini-app experiences into a single platform built for speed, convenience, and personalization.", " нь өдөр тутмын санхүүгээ нэг дороос хялбар удирдахад зориулсан Монголын шинэ үеийн апп юм. Төлбөр, банк, өдөр тутмын үйлчилгээ болон мини аппуудыг нэг платформд нэгтгэж, хурдан, хялбар, хэрэглэгч бүрд тохирсон үйлчилгээг хүргэдэг.")}
          </ScrollWordReveal>
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="dp__grid">
        <div className="dp__grid-item dp__grid-item--full-top" data-reveal="image">
          <img src={digipayImg1} loading="lazy" decoding="async" alt={t("Digipay branding showcase layout", "Digipay брэндийн загвар")} />
        </div>
        <div className="dp__grid-item dp__grid-item--left" data-reveal="image" style={{ "--reveal-delay": "90ms" }}>
          <img src={digipayImg2} loading="lazy" decoding="async" alt={t("Digipay app interface", "Digipay аппын интерфэйс")} />
        </div>
        <div className="dp__grid-item dp__grid-item--right-tall" data-reveal="image" style={{ "--reveal-delay": "180ms" }}>
          <img src={digipayImg3} loading="lazy" decoding="async" alt={t("Digipay feature showcase", "Digipay аппын боломжууд")} />
        </div>
        <div className="dp__grid-item dp__grid-item--left-bottom" data-reveal="image" style={{ "--reveal-delay": "270ms" }}>
          <img src={digipayImg4} loading="lazy" decoding="async" alt={t("Digipay user experience", "Digipay хэрэглэгчийн туршлага")} />
        </div>
      </div>

      <ProjectContribution classPrefix="dp">
        {t(
          "Over six months, I helped take Digipay from identifying what users needed and where they struggled to delivering the final product. I worked across the full design process, from interviews and user research to journey mapping and prototyping. Along the way, I learned how to communicate with business and engineering teams and align them around a shared direction.",
          "Хэрэглэгчийн асуудал болон хүсэж буй зүйлсийг тодорхойлохоос эхлээд ярилцлага, хэрэглэгчийн судалгаа, туулах зам, туршилтын хувилбар зэрэг бүхий л шат дамжлагыг дамжин 6 сарын дотор эцсийн бүтээгдэхүүнийг бий болгосон. Бүтээгдэхүүнийг хөгжүүлэх явцад бизнес болон хөгжүүлэлтийн багуудтай хэрхэн ойлголцох, нэг шугаманд оруулах тал дээр маш их зүйл сурч мэдэж чадсан."
        )}
      </ProjectContribution>

      <Footer />
    </div>
  );
}