"use client";
import { useMemo, useState } from "react";
import Icon from "./Icon";

const fmt = (n) => Math.round(n).toLocaleString("en-US");

export default function Pricing({ project, t, locale }) {
  const tiers = project.pricing.tiers;
  const pay = project.payment;
  const [area, setArea] = useState(project.sizes[0]);
  const [tier, setTier] = useState(0);

  const calc = useMemo(() => {
    const price = tiers[tier].price;
    const total = area * price;
    const down = (total * pay.down) / 100;
    const balance = total - down;
    const count = Math.max(1, Math.round(pay.months / pay.every));
    return { total, down, balance, count, each: balance / count };
  }, [area, tier, tiers, pay]);

  return (
    <div>
      <div className="tiers">
        {tiers.map((x) => (
          <div className="tier" key={x.price}>
            <span className="tier__k">{x.key[locale]}</span>
            <span className="tier__v">
              {fmt(x.price)} <small>{t.egp} / {t.sqm}</small>
            </span>
          </div>
        ))}
      </div>

      <div className="pay">
        <span className="eyebrow">{t.payment}</span>
        <div className="pay__steps">
          <span><b>{pay.down}%</b> {t.down}</span>
          <i className="pay__line" />
          <span>
            {t.rest} {pay.every > 1 ? `${pay.every} ${t.monthsUnit} / ${t.months} ${t.months}` : `${pay.months} ${t.months}`}
          </span>
        </div>
        <p className="small muted">
          {locale === "ar"
            ? `${pay.down}% مقدم، والباقي على ${pay.months} شهر${pay.every > 1 ? `، قسط كل ${pay.every} شهور` : ""}.`
            : `${pay.down}% down payment, balance over ${pay.months} months${pay.every > 1 ? `, paid every ${pay.every} months` : ""}.`}
        </p>
      </div>

      <div className="calc">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <span className="eyebrow">{t.estimate}</span>
          <Icon name="ruler" size={18} />
        </div>
        <div className="calc__form">
          <div className="field">
            <label htmlFor="area">{t.area}</label>
            <select id="area" value={area} onChange={(e) => setArea(Number(e.target.value))}>
              {project.sizes.map((s) => (
                <option key={s} value={s}>{s} {t.sqm}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="tier">{t.floorType}</label>
            <select id="tier" value={tier} onChange={(e) => setTier(Number(e.target.value))}>
              {tiers.map((x, i) => (
                <option key={x.price} value={i}>{x.key[locale]}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="calc__out">
          <div className="calc__cell is-main">
            <span>{t.total}</span>
            <b>{fmt(calc.total)}</b>
          </div>
          <div className="calc__cell">
            <span>{t.downAmount} {pay.down}%</span>
            <b>{fmt(calc.down)}</b>
          </div>
          <div className="calc__cell">
            <span>{t.installment}</span>
            <b>{fmt(calc.each)}</b>
          </div>
          <div className="calc__cell">
            <span>{t.installments}</span>
            <b>{calc.count}</b>
          </div>
        </div>
        <p className="small muted">{t.estimateNote}</p>
      </div>
    </div>
  );
}
