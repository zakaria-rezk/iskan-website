import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import Contact from "./Contact";
import { site } from "../data/site";

export default function ListingView({ listing, t, locale }) {
  const base = locale === "en" ? "/en" : "";
  return (
    <>
      <section className="section section--navy" style={{ paddingTop: "clamp(7rem, 14vh, 9rem)" }}>
        <div className="wrap">
          <Link href={`${base}/#listings`} className="crumb">
            <Icon name="arrow" size={14} style={{ transform: locale === "ar" ? "rotate(180deg)" : "none" }} />
            {t.listingTitle}
          </Link>
          <div className="lcard">
            <div className="lcard__poster" data-reveal>
              <Image
                src={listing.poster}
                alt={listing.posterAlt[locale]}
                width={1145}
                height={1373}
                sizes="(max-width: 860px) 100vw, 40vw"
                style={{ width: "100%", height: "auto" }}
                priority
              />
            </div>
            <div className="lcard__body">
              <div className="lcard__head">
                <span className="badge badge--solid">{listing.badge[locale]}</span>
                <h1 className="h2" style={{ fontSize: "clamp(2rem,5vw,3rem)" }}>{listing.name[locale]}</h1>
                <p className="addr" style={{ marginBottom: "1rem" }}>
                  <Icon name="pin" size={18} />
                  {listing.location[locale]}
                </p>
                {listing.price ? (
                  <p className="lcard__price">
                    {t.price} <b>{listing.price.toLocaleString("en-US")}</b> {t.egp}
                  </p>
                ) : null}
              </div>
              <div className="lcard__facts">
                <div className="facts" style={{ borderTopColor: "var(--navy-line)" }}>
                  {listing.facts.map((f, i) => (
                    <div className="fact" key={i} data-reveal style={{ "--d": `${i * 0.05}s` }}>
                      <div className="fact__l">{f.label[locale]}</div>
                      <div className="fact__v">{f.value[locale]}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lcard__cta">
                <div className="row mt2">
                  <a href={`tel:${site.phoneTel}`} className="btn btn--solid">
                    <Icon name="phone" size={15} />
                    {site.phone}
                  </a>
                  <a href={`https://wa.me/${site.whatsapp}`} className="btn btn--ghost" target="_blank" rel="noopener">
                    <Icon name="whatsapp" size={16} />
                    {t.whatsapp}
                  </a>
                </div>
                <p className="small muted mt2">{t.listingLead}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Contact t={t} locale={locale} subject={listing.name[locale]} />
    </>
  );
}
