"use client";
import { useState } from "react";
import Image from "next/image";
import Icon from "./Icon";

export default function Units({ project, t, locale }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const units = project.units || [];
  const u = units[active];
  const extra = (project.sizes || []).filter((s) => !units.some((x) => x.area === s));

  return (
    <div className="units">
      <div>
        <div className="chips" role="tablist" aria-label={t.units}>
          {units.map((unit, i) => (
            <button
              key={unit.area + i}
              className={`chip${i === active ? " is-active" : ""}`}
              onClick={() => setActive(i)}
              role="tab"
              aria-selected={i === active}
            >
              <b>{unit.area}</b> <small>{t.sqm}</small>
            </button>
          ))}
        </div>
        {extra.length > 0 && (
          <div className="sizelist">
            <span className="sizelist__lbl">{t.otherSizes}:</span>
            {extra.map((s) => (
              <span key={s} className="sizelist__i">{s} {t.sqm}</span>
            ))}
          </div>
        )}
      </div>

      <div className="unitpanel">
        <button className="plan" onClick={() => setZoom(true)} aria-label={t.viewPlan}>
          <Image
            src={u.plan}
            alt={`${project.name[locale]} ${u.area} ${t.sqm}`}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            style={{ objectFit: "contain" }}
          />
          <span className="plan__zoom"><Icon name="zoom" size={13} /> {t.viewPlan}</span>
        </button>
        <div className="unitmeta">
          <div className="unitmeta__area">
            {u.area}
            <span>{t.sqm}</span>
          </div>
          <dl className="unitmeta__rows">
            {u.unitNo && (
              <div className="unitmeta__row">
                <dt>{t.unitNo}</dt>
                <dd>{u.unitNo}</dd>
              </div>
            )}
            {u.floor && (
              <div className="unitmeta__row">
                <dt>{t.floor}</dt>
                <dd>{u.floor[locale]}</dd>
              </div>
            )}
            {u.layout && (
              <div className="unitmeta__row">
                <dt>{t.layout}</dt>
                <dd>{u.layout[locale]}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {zoom && (
        <div className="lb" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <button className="lb__x" onClick={() => setZoom(false)} aria-label={t.close}>
            <Icon name="check" size={18} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={u.plan} alt={`${project.name[locale]} ${u.area} ${t.sqm}`} />
        </div>
      )}
    </div>
  );
}
