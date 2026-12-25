import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import Units from "./Units";
import Pricing from "./Pricing";
import Location from "./Location";
import Contact from "./Contact";
import ProjectCard from "./ProjectCard";
import { projects, priceFrom } from "../data/projects";
import { site } from "../data/site";

export default function ProjectView({ project, t, locale }) {
  const base = locale === "en" ? "/en" : "";
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);
  const hasHero = Boolean(project.hero);

  return (
    <>
      <section className={`phero${hasHero ? "" : " phero--type"}`}>
        {hasHero && (
          <div className="phero__media">
            <Image src={project.hero} alt={project.heroAlt[locale]} fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 42%" }} />
          </div>
        )}
        <div className="hero__scrim" />
        <div className="phero__body">
          <Link href={`${base}/#projects`} className="crumb">
            <Icon name="arrow" size={14} style={{ transform: locale === "ar" ? "rotate(180deg)" : "none" }} />
            {t.backToProjects}
          </Link>
          <span className="eyebrow">{t.projectNo} {String(project.order).padStart(2, "0")}</span>
          <h1>{project.name[locale]}</h1>
          <p className="phero__loc">{project.location[locale]}</p>
          <p className="phero__tag">{project.tagline[locale]}</p>
          <div className="pstrip">
            <div className="pstrip__i">
              <div className="pstrip__n">{t.from} {priceFrom(project).toLocaleString("en-US")}</div>
              <div className="pstrip__l">{t.egp}</div>
            </div>
            {project.facts.slice(0, 3).map((f, i) => (
              <div className="pstrip__i" key={i}>
                <div className="pstrip__n">{f.value[locale]}</div>
                <div className="pstrip__l">{f.label[locale]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="subnav">
        <div className="subnav__inner">
          <a href="#overview">{t.projectFacts}</a>
          <a href="#units">{t.units}</a>
          <a href="#pricing">{t.payment}</a>
          <a href="#location">{t.location}</a>
          <a href={`tel:${site.phoneTel}`} className="btn btn--solid">
            <Icon name="phone" size={14} />
            {t.callNow}
          </a>
        </div>
      </div>

      <section className="section section--navy" id="overview">
        <div className="wrap">
          <div className="overview">
            <div className="overview__text">
              <span className="eyebrow">{t.aboutTitle}</span>
              <p data-reveal>{project.intro[locale]}</p>
              <div className="hl mt1" data-reveal>
                {project.highlights.map((h, i) => (
                  <div className="hl__item" key={i}>
                    <span className="hl__ico"><Icon name={h.icon} size={17} /></span>
                    <span>{h[locale]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className="eyebrow">{t.projectFacts}</span>
              <div className="facts mt1">
                {project.facts.map((f, i) => (
                  <div className="fact" key={i} data-reveal style={{ "--d": `${i * 0.05}s` }}>
                    <div className="fact__l">{f.label[locale]}</div>
                    <div className="fact__v">{f.value[locale]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light" id="units">
        <div className="wrap">
          <div className="shead shead--split">
            <div>
              <span className="eyebrow">{t.units}</span>
              <h2 className="h2">{locale === "ar" ? "الوحدات والمخططات" : "Units and plans"}</h2>
            </div>
            <p className="lead">{locale === "ar"
              ? "المخططات الأصلية للوحدات بمساحاتها. اختار المساحة تشوف المخطط وتفاصيلها."
              : "The original unit plans with their sizes. Pick a size to see its plan and details."}</p>
          </div>
          <Units project={project} t={t} locale={locale} />
        </div>
      </section>

      <section className="section section--navy" id="pricing">
        <div className="wrap">
          <div className="shead shead--split">
            <div>
              <span className="eyebrow">{t.payment}</span>
              <h2 className="h2">{locale === "ar" ? "السعر وخطة السداد" : "Price and payment plan"}</h2>
            </div>
            <p className="lead">{locale === "ar"
              ? "سعر المتر المعلن لكل دور، وخطة السداد كما هي. الحاسبة تحت تقديرية."
              : "The published price per m² for each floor, and the payment plan as it is. The calculator below is indicative."}</p>
          </div>
          <Pricing project={project} t={t} locale={locale} />
        </div>
      </section>

      <section className="section section--navy2" id="location">
        <div className="wrap">
          <Location project={project} t={t} locale={locale} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--light">
          <div className="wrap">
            <div className="shead">
              <span className="eyebrow">{t.otherProjects}</span>
            </div>
            <div className="cards">
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} t={t} locale={locale} base={base} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Contact t={t} locale={locale} subject={project.name[locale]} />
    </>
  );
}
