import { useLanguage } from "./Language";
import "./MyOffers.css";


const getOffers = (t) => [
  {
    id: "uxui",
    name: t("UX/UI Project", "UX/UI дизайны төсөл"),
    desc: t("Web, App, Complex systems anything.", "Вэб, апп, нарийн төвөгтэй системийн дизайн."),
    price: t("from 2,499$", "2,499 ам.доллароос"),
    items: [
      t("UI/UX design tailored to your product goals and users", "Таны бүтээгдэхүүний зорилго, хэрэглэгчдэд тохирсон UX/UI дизайн"),
      t("Wireframes, user flows, and clickable prototypes", "Дэлгэцийн эх загвар, хэрэглэгчийн үйлдлийн дараалал, туршиж болох прототип"),
      t("Clean, functional interfaces focused on usability", "Ойлгомжтой, хэрэглэхэд хялбар интерфэйс"),
      t("Consistent design system to keep your product scalable", "Бүтээгдэхүүнээ өргөжүүлэхэд зориулсан нэгдсэн дизайны систем"),
      t("End-to-end design from idea to developer-ready screens", "Санаанаас эхлээд хөгжүүлэлтэд бэлэн дэлгэцийн загвар хүртэлх дизайн"),
    ],
  },
  {
    id: "consulting",
    name: t("Design consulting or Audit", "Дизайны зөвлөгөө эсвэл аудит"),
    desc: t("What you need? Actually, what you don't need?", "Юу хэрэгтэй, юуг хасаж болохыг хамтдаа тодруулъя."),
    price: t("from 999$", "999 ам.доллароос"),
    items: [
      t("UX/UI consulting to improve your product experience", "Бүтээгдэхүүний хэрэглээг сайжруулах UX/UI зөвлөгөө"),
      t("Design audit to find usability issues and gaps", "Хэрэглээнд тулгарч буй асуудал, дутагдлыг илрүүлэх дизайны аудит"),
      t("Review of user flows and journeys", "Хэрэглэгчийн үйлдлийн дараалал болон нийт туршлагын үнэлгээ"),
      t("Clear, actionable improvement suggestions", "Хэрэгжүүлэхэд бэлэн, тодорхой сайжруулалтын санал"),
      t("Consistency check across all screens", "Бүх дэлгэцийн дизайны нийцтэй байдлын шалгалт"),
      t("Practical feedback you can implement right away", "Шууд хэрэгжүүлж болох зөвлөмж"),
    ],
  },
];

export default function MyOffers() {
  const { t } = useLanguage();
  const offers = getOffers(t);
  return (
    <section className="mo">
      {/* Heading */}
      <div className="mo__header">
        <h2 className="mo__title" data-reveal="text">{t("My offers", "Миний үйлчилгээ")}</h2>
        <p className="mo__sub" data-reveal="text">{t("Straight to the business, right? I'll make it simple.", "Шууд гол зүйлдээ оръё. Үйлчилгээгээ товч танилцуулъя.")}</p>
      </div>

      {/* Cards — badge is absolute inside here, behind first card */}
      <div className="mo__cards">

        {/* Badge tucked behind the first card */}
        <div className="mo__badge">{t("Kind of Bestseller", "Эрэлттэй үйлчилгээ")}</div>

        {offers.map((o, index) => (
          <div
            key={o.id}
            className="offer"
            data-reveal="image"
            style={{ "--reveal-delay": `${index * 120}ms` }}
          >
            <div className="offer__top">
              <div className="offer__meta">
                <span className="offer__name">{o.name}</span>
                <span className="offer__desc">{o.desc}</span>
              </div>
              <span className="offer__price">{o.price}</span>
            </div>

            <div className="offer__divider" />

            <ul className="offer__list">
              {o.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}