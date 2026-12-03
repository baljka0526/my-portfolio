import { useLanguage } from "./Language";
import "./FeaturedWorks.css";
import digipayImg from "./assets/digipay.png";
import khanImg from "./assets/khan.png";
import dataschoolImg from "./assets/dataschool.png";
import LetsreadImg from "./assets/LetsreadImg.png";
import digipayLogo from "./assets/digipayLogo.svg";
import khanLogo from "./assets/khanLogo.svg";
import dataschoolLogo from "./assets/dataschoolLogo.svg";
import LetsreadLogo from "./assets/LetsreadLogo.svg";
import { preloadProjectHero } from "./projectHeroes";
import { Link } from "react-router-dom";

const ArrowDiagonal = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M4 4h10v10M4 14 14 4" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const getProjects = (t) => [
  {
    id: "digipay",
    tag: t("Mobile App, Branding", "Гар утасны апп, брэндинг"),
    title: t("Digipay Super app", "Digipay супер апп"),
    subtitle: t("One app that handles everything", "Бүх үйлчилгээг нэг апп-д"),
    bg: "card__img--digipay",
    image: digipayImg,
    logo: digipayLogo,
    href: "/digipay",
  },
  {
    id: "khan",
    tag: t("Mobile app, Web, Kiosk", "Гар утасны апп, вэб, киоск"),
    title: t("Khan Bank", "ХААН Банк"),
    subtitle: t("Largest bank in Mongolia", "Монголын хамгийн том банк"),
    bg: "card__img--khan",
    image: khanImg,
    logo: khanLogo,
    href: "/khan",
  },
  {
    id: "dataschool",
    tag: t("Web, Branding", "Вэб, брэндинг"),
    title: "Data-School.mn",
    subtitle: t("Online learning platform", "Цахим сургалтын платформ"),
    bg: "card__img--dataschool",
    image: dataschoolImg,
    logo: dataschoolLogo,
    href: "/dataschool",
  },
  {
    id: "letsread",
    tag: t("Mobile app", "Гар утасны апп"),
    title: "Let's Read",
    subtitle: t("Online book reading platform for kids", "Хүүхдийн цахим номын платформ"),
    bg: "card__img--letsread",
    image: LetsreadImg,
    logo: LetsreadLogo,
    href: "/letsread",
  },
];

export default function FeaturedWorks() {
  const { t } = useLanguage();
  const projects = getProjects(t);
  return (
    <section className="fw">
      <h2 className="fw__heading" data-reveal="text">{t("Featured works", "Онцлох төслүүд")}</h2>

      <div className="fw__grid">
        {projects.map((p, index) => (
          <Link
            key={p.id}
            to={p.href}
            className="card"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") preloadProjectHero(p.href);
            }}
            onFocus={() => preloadProjectHero(p.href)}
            data-reveal="image"
            style={{ "--reveal-delay": `${index * 90}ms` }}
          >
            <div className={`card__img ${p.bg}`}>
              {p.logo && (
                <img
                  src={p.logo}
                  alt=""
                  className="card__logo"
                />
              )}
              <img src={p.image} alt={p.title} className="card__photo" />
              <span className="card__tag">{p.tag}</span>
            </div>

            <div className="card__body">
              <div className="card__info">
                <span className="card__title">{p.title}</span>
                <span className="card__sub">{p.subtitle}</span>
              </div>
              <div className="card__arrow">
                <ArrowDiagonal />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}