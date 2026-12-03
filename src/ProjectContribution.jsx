import { useLanguage } from "./Language";
import ScrollWordReveal from "./ScrollWordReveal";

export default function ProjectContribution({ classPrefix, children }) {
  const { language, t } = useLanguage();

  return (
    <section className={`${classPrefix}__desc`} aria-labelledby="project-contribution">
      <div className={`${classPrefix}__desc-left`} data-reveal="text">
        <h2 className={`${classPrefix}__headline`} id="project-contribution">
          <span className="hl-sans">{t("How I", "Миний")}</span>{" "}
          <br />
          <span className="hl-sans">{t("contributed", "оролцоо")}</span>
        </h2>
      </div>
      <div className={`${classPrefix}__desc-right`}>
        <ScrollWordReveal key={language}>{children}</ScrollWordReveal>
      </div>
    </section>
  );
}
