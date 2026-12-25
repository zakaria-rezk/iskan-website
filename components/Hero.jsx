import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import HeroMotion from "./HeroMotion";
import { site } from "../data/site";
import { priceFrom } from "../data/projects";

export default function Hero({ project, t, locale }) {
  const has = Boolean(project?.hero);
  return (
    <section className="hero">
      <div className="hero__media">
        {has ? (
          <Image
            src={project.hero}
            alt={project.heroAlt[locale]}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 42%" }}
          />
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 100% at 70% 10%, #16293f, #0a1628 60%)" }} />
        )}
      </div>
      <div className="hero__scrim" />
      <div className="hero__frame" />
      <div className="hero__content">
        <div className="hero__brand fade-up" style={{ "--d": "0.05s" }}>
          <Image src="/brand/logo-mark.png" alt="" width={60} height={33} style={{ height: "auto" }} priority />
          <span className="hero__brandline">
            <span className="hero__brandword">iSKAN</span>
            <span className="hero__brandsub">{locale === "ar" ? "للتطوير العقاري" : "REAL ESTATE DEVELOPMENT"}</span>
          </span>
        </div>

        <span className="eyebrow fade-up" style={{ "--d": "0.15s" }}>
          {locale === "ar" ? "مشروعات في الغردقة" : "Projects in Hurghada"}
        </span>

        {project ? (
          <>
            <h1 className="fade-up" style={{ "--d": "0.25s" }}>{project.name[locale]}</h1>
            <span className="hero__tag fade-up" style={{ "--d": "0.35s" }}>{project.tagline[locale]}</span>
            <div className="hero__meta fade-up" style={{ "--d": "0.45s" }}>
              <span>{project.shortLocation[locale]}</span>
              <span>
                {t.from} {priceFrom(project).toLocaleString("en-US")} {t.egp}
              </span>
              {project.facts?.[5] && <span>{project.facts[5].value[locale]}</span>}
            </div>
            <div className="hero__cta fade-up" style={{ "--d": "0.55s" }}>
              <Link href={`${locale === "en" ? "/en" : ""}/projects/${project.slug}`} className="btn btn--solid">
                {t.viewProject}
                <Icon name="arrow" size={16} />
              </Link>
              <a href={`tel:${site.phoneTel}`} className="btn btn--ghost">
                <Icon name="phone" size={15} />
                {site.phone}
              </a>
            </div>
          </>
        ) : (
          <h1 className="fade-up" style={{ "--d": "0.25s" }}>{site.brand}</h1>
        )}
      </div>
      <div className="hero__scroll">
        <span>{t.scroll}</span>
        <i />
      </div>
      <HeroMotion />
    </section>
  );
}
