import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import Hero from "./Hero";
import ProjectCard from "./ProjectCard";
import Contact from "./Contact";
import { projects } from "../data/projects";
import { listings } from "../data/listings";
import { site } from "../data/site";

export default function HomeView({ t, locale }) {
  const base = locale === "en" ? "/en" : "";
  const featured = projects.find((p) => p.featured) || projects[0];

  return (
    <>
      <Hero project={featured} t={t} locale={locale} />

      <section className="section section--light" id="about">
        <div className="wrap">
          <div className="about">
            <div>
              <Image src="/brand/logo-mark.png" alt="" width={200} height={110} className="about__mark" />
              <span className="eyebrow">{t.aboutTitle}</span>
              <h2 className="h2" style={{ maxWidth: "16ch" }}>
                {locale === "ar" ? "تطوير عقاري في الغردقة، بأرقام معلنة" : "Real estate in Hurghada, with published numbers"}
              </h2>
            </div>
            <div className="about__body">
              <p className="lead" data-reveal>{t.aboutBody}</p>
              <p className="lead" data-reveal style={{ "--d": "0.08s" }}>{t.aboutBody2}</p>
              <div className="statline" data-reveal style={{ "--d": "0.14s" }}>
                <div className="statline__item">
                  <div className="statline__n">{projects.length}</div>
                  <div className="statline__l">{t.projectsTitle}</div>
                </div>
                <div className="statline__item">
                  <div className="statline__n">{site.city[locale]}</div>
                  <div className="statline__l">{locale === "ar" ? "كل المشروعات" : "All projects"}</div>
                </div>
                <div className="statline__item">
                  <div className="statline__n">{locale === "ar" ? "أقساط وكاش" : "Plans and cash"}</div>
                  <div className="statline__l">{locale === "ar" ? "طرق السداد" : "Payment"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy" id="projects">
        <div className="wrap">
          <div className="shead shead--split">
            <div>
              <span className="eyebrow">{t.projectsTitle}</span>
              <h2 className="h2">{locale === "ar" ? "مشروعاتنا" : "Our projects"}</h2>
            </div>
            <p className="lead">{t.projectsLead}</p>
          </div>
          <div className="cards">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} t={t} locale={locale} base={base} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light" id="listings">
        <div className="wrap">
          <div className="shead shead--split">
            <div>
              <span className="eyebrow">{t.listingTitle}</span>
              <h2 className="h2">{t.listingTitle}</h2>
            </div>
            <p className="lead">{t.listingLead}</p>
          </div>
          <div className="stack">
            {listings.map((l) => (
              <div className="lcard" key={l.slug} data-reveal>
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
                <div>
                  <span className="badge">{l.badge[locale]}</span>
                  <h3 className="h2" style={{ fontSize: "clamp(1.5rem,3.4vw,2.2rem)" }}>{l.name[locale]}</h3>
                  <p className="lead" style={{ marginBottom: "1rem" }}>{l.location[locale]}</p>
                  <div className="facts" style={{ borderTopColor: "var(--paper-line)" }}>
                    {l.facts.slice(0, 4).map((f, i) => (
                      <div className="fact" key={i}>
                        <div className="fact__l">{f.label[locale]}</div>
                        <div className="fact__v">{f.value[locale]}</div>
                      </div>
                    ))}
                  </div>
                  <div className="row mt2">
                    <Link href={`${base}/listings/${l.slug}`} className="btn btn--dark">
                      {t.seeListing}
                      <Icon name="arrow" size={16} />
                    </Link>
                    <a href={`https://wa.me/${site.whatsapp}`} className="btn btn--ghost" target="_blank" rel="noopener">
                      <Icon name="whatsapp" size={16} />
                      {t.whatsapp}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact t={t} locale={locale} />
    </>
  );
}
