"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import { priceFrom } from "../data/projects";
import { site } from "../data/site";

export default function SimpleProject({ project, t, locale }) {
  const units = project.units || [];
  const [active, setActive] = useState(0);
  const u = units[active];
  const extra = (project.sizes || []).filter((s) => !units.some((x) => x.area === s));
  const pay = project.payment;
  const base = locale === "en" ? "/en" : "";
  const hasHero = Boolean(project.hero);
  const price = priceFrom(project).toLocaleString("en-US");

  return (
    <div className="s-page">
      <section className={`shero${hasHero ? "" : " shero--type"}`}>
        {hasHero && (
          <div className="shero__media">
            <Image src={project.hero} alt={project.heroAlt[locale]} fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        )}
        {!hasHero && <Image src="/brand/logo-mark.png" alt="" width={420} height={230} className="shero__mark" />}
        <div className="shero__grad" />
        <div className="wrap shero__in">
          <Link href={`${base}/#projects`} className="shero__back">
            <Icon name="arrow" size={14} style={{ transform: locale === "ar" ? "rotate(180deg)" : "none" }} />
            {t.backToProjects}
          </Link>
          <h1>{project.name[locale]}</h1>
          <p className="shero__loc">{project.location[locale]}</p>
          <p className="shero__price">
            {t.from} <b>{price}</b> {t.egp}
          </p>
        </div>
      </section>

      <section className="s-sec">
        <div className="wrap">
          <p className="s-lead">{project.intro[locale]}</p>
        </div>
      </section>

      <section className="s-sec s-sec--tight">
        <div className="wrap">
          <h2 className="s-h2">{locale === "ar" ? "المساحات والمخططات" : "Sizes and plans"}</h2>
          {units.length > 0 && (
            <>
              <div className="s-chips">
                {units.map((unit, i) => (
                  <button
                    key={unit.area + i}
                    className={`s-chip${i === active ? " is-active" : ""}`}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                  >
                    {unit.area} <small>{t.sqm}</small>
                  </button>
                ))}
              </div>
              <div className="s-plan">
                <Image
                  src={u.plan}
                  alt={`${project.name[locale]} ${u.area} ${t.sqm}`}
                  width={1200}
                  height={900}
                  sizes="(max-width: 860px) 100vw, 760px"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <dl className="s-meta">
                {u.floor && (
                  <div>
                    <dt>{t.floor}</dt>
                    <dd>{u.floor[locale]}</dd>
                  </div>
                )}
                {u.layout && (
                  <div>
                    <dt>{t.layout}</dt>
                    <dd>{u.layout[locale]}</dd>
                  </div>
                )}
                {u.unitNo && (
                  <div>
                    <dt>{t.unitNo}</dt>
                    <dd>{u.unitNo}</dd>
                  </div>
                )}
              </dl>
            </>
          )}
          {extra.length > 0 && (
            <p className="s-note">
              {t.otherSizes}: {extra.map((s) => `${s} ${t.sqm}`).join(locale === "ar" ? "، " : ", ")}
            </p>
          )}
        </div>
      </section>

      <section className="s-sec s-sec--navy">
        <div className="wrap">
          <h2 className="s-h2">{locale === "ar" ? "السعر والسداد" : "Price and payment"}</h2>
          <p className="s-big">{t.from}</p>
          <p className="s-price">
            <b>{price}</b>
            <span>{t.egp}</span>
          </p>
          <ul className="s-rows">
            {project.pricing.tiers.map((tier, i) => (
              <li key={i}>
                <span>{tier.key[locale]}</span>
                <b>{tier.price.toLocaleString("en-US")} {t.egp} / {t.sqm}</b>
              </li>
            ))}
          </ul>
          <p className="s-lead s-lead--cream">
            {locale === "ar"
              ? `${pay.down}% مقدم، والباقي على ${pay.months} شهر${pay.every > 1 ? `، قسط كل ${pay.every} شهور` : ""}.`
              : `${pay.down}% down payment, balance over ${pay.months} months${pay.every > 1 ? `, paid every ${pay.every} months` : ""}.`}
          </p>
        </div>
      </section>

      <div className="s-bar">
        <a href={`tel:${site.phoneTel}`} className="s-bar__btn s-bar__btn--solid">
          <Icon name="phone" size={17} />
          {site.phone}
        </a>
        <a href={`https://wa.me/${site.whatsapp}`} className="s-bar__btn" target="_blank" rel="noopener">
          <Icon name="whatsapp" size={18} />
          {t.whatsapp}
        </a>
      </div>
    </div>
  );
}
