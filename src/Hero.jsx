import { useLanguage } from "./Language";
import Navbar from "./Navbar";
import ScrollWordReveal from "./ScrollWordReveal";
import "./Hero.css";

export default function Hero() {
  const { language, t } = useLanguage();
  return (
    <div className="port">
      <div className="noise" aria-hidden="true" />

      <Navbar />

      {/* ── Hero top: text + stacked badges ── */}
      <div className="hero__top">
        <div className="hero__text">
          <div className="hero__greeting">
            <span className="hero__greeting-text">{t("hi, I'm Baljka", "Сайн уу, Намайг Балжка гэдэг")}</span>
            <span className="hero__greeting-wave" aria-hidden="true">👋</span>
          </div>
          <h1 className="hero__headline">
            <span className="hl-sans">{t("Digital Experience ", "Дижитал туршлага")}</span><br />
            <em className="hl-serif">{t("Creator", "бүтээгч")}</em>
          </h1>
        </div>

        {/* Stacked badges — purple behind, orange on top; hover fans them out */}
        <div className="badge-stack" role="group" aria-label={t("Availability status", "Хамтран ажиллах боломж")}>
          <div className="badge badge--purple">
            <span className="badge__label">{t("Not so sure? Let's talk", "Эргэлзэж байвал мэйл биччих")}</span>
          </div>
          <div className="badge badge--orange">
            <span className="badge__label">{t("Open to work! Let's collab", "Хамтран ажиллая!")}</span>
          </div>
        </div>
      </div>

      {/* ── About gradient block ── */}
      <div className="hero__about">
        <ScrollWordReveal key={language} className="hero__bio">{t("I design products people trust. As a UX Designer with expertise in business, finance, and digital innovation, I create experiences that balance user needs with business growth. From banking apps to AI products, I focus on turning complexity into clarity.", "Би хүмүүсийн итгэж хэрэглэдэг бүтээгдэхүүн зохион бүтээдэг. Бизнес, санхүү, дижитал инновацын туршлагатай UX дизайнерын хувьд хэрэглэгчийн хэрэгцээ, бизнесийн өсөлтийг хослуулсан шийдэл гаргадаг. Банкны аппаас хиймэл оюуны бүтээгдэхүүн хүртэл нарийн төвөгтэй зүйлийг ойлгомжтой болгоход анхаардаг.")}</ScrollWordReveal>
        <p className="hero__sub" data-reveal="text">{t("Creating Meaning", "Хувь нэмэр оруулах нь")}</p>
      </div>
    </div>
  );
}