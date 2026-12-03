import digipay768 from "./assets/project-heroes/digipay-768.webp";
import digipay1440 from "./assets/project-heroes/digipay-1440.webp";
import digipay2160 from "./assets/project-heroes/digipay-2160.webp";
import khan768 from "./assets/project-heroes/khan-768.webp";
import khan1440 from "./assets/project-heroes/khan-1440.webp";
import khan2160 from "./assets/project-heroes/khan-2160.webp";
import dataschool768 from "./assets/project-heroes/dataschool-768.webp";
import dataschool1440 from "./assets/project-heroes/dataschool-1440.webp";
import dataschool2160 from "./assets/project-heroes/dataschool-2160.webp";
import letsread768 from "./assets/project-heroes/letsread-768.webp";
import letsread1440 from "./assets/project-heroes/letsread-1440.webp";
import letsread2160 from "./assets/project-heroes/letsread-2160.webp";

export const projectHeroes = {
  "/digipay": {
    src: digipay1440,
    srcSet: `${digipay768} 768w, ${digipay1440} 1440w, ${digipay2160} 2160w`,
    sizes: "100vw",
  },
  "/khan": {
    src: khan1440,
    srcSet: `${khan768} 768w, ${khan1440} 1440w, ${khan2160} 2160w`,
    sizes: "100vw",
  },
  "/dataschool": {
    src: dataschool1440,
    srcSet: `${dataschool768} 768w, ${dataschool1440} 1440w, ${dataschool2160} 2160w`,
    sizes: "100vw",
  },
  "/letsread": {
    src: letsread1440,
    srcSet: `${letsread768} 768w, ${letsread1440} 1440w, ${letsread2160} 2160w`,
    sizes: "100vw",
  },
};
const preloadedHeroes = new Map();

export function preloadProjectHero(pathname) {
  const hero = projectHeroes[pathname];
  if (!hero) return;

  const viewport = `${window.innerWidth}:${window.devicePixelRatio}`;
  if (preloadedHeroes.get(pathname)?.viewport === viewport) return;

  const image = new Image();
  preloadedHeroes.set(pathname, { viewport, image });
  image.onerror = () => {
    if (preloadedHeroes.get(pathname)?.image === image) {
      preloadedHeroes.delete(pathname);
    }
  };
  image.sizes = hero.sizes;
  image.srcset = hero.srcSet;
  image.src = hero.src;
}
