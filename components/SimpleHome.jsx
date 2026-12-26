import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import Hero from "./Hero";
import ProjectCard from "./ProjectCard";
import Contact from "./Contact";
import { projects } from "../data/projects";
import { listings } from "../data/listings";
import { site } from "../data/site";

export default function SimpleHome({ t, locale }) {
  const base = locale === "en" ? "/en" : "";
  const featured = projects.find((p) => p.featured) || projects[0];

  return (
    <>
      <Hero project={featured} t={t} locale={locale} />

      <section className="s-sec s-sec--tight" id="projects">
        <div className="wrap">
          <h2 className="s-h2">{locale === "ar" ? "مشروعاتنا" : "Our projects"}</h2>
          <div className="cards">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} t={t} locale={locale} base={base} />
            ))}
          </div>
        </div>
      </section>

      <section className="s-sec s-sec--navy" id="listings">
        <div className="wrap">
          <h2 className="s-h2">{t.listingTitle}</h2>
          {listings.map((l) => (
            <div className="lcard lcard--simple" key={l.slug}>
              <Link href={`${base}/listings/${l.slug}`} className="lcard__poster">
                <Image
                  src={l.poster}
                  alt={l.posterAlt[locale]}
                  width={760}
                  height={912}
                  sizes="(max-width: 860px) 100vw, 40vw"
                  style={{ width: "100%", height: "auto" }}
                />
              </Link>
              <div className="lcard__body">
                <h3 className="s-h3">{l.name[locale]}</h3>
                <p className="s-lead s-lead--cream">{l.location[locale]}</p>
                {l.price ? (
                  <p className="lcard__price lcard__price--card">
                    {t.price} <b>{l.price.toLocaleString("en-US")}</b> {t.egp}
                  </p>
                ) : null}
                <Link href={`${base}/listings/${l.slug}`} className="btn btn--solid" style={{ marginBlockStart: "1.6rem" }}>
                  {t.seeListing}
                  <Icon name="arrow" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Contact t={t} locale={locale} />
    </>
  );
}
