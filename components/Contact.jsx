"use client";
import { useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import { site } from "../data/site";

export default function Contact({ t, locale, subject, withBg = true }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const send = (e) => {
    e.preventDefault();
    const lines =
      locale === "ar"
        ? [
            `السلام عليكم، أنا ${name || "..."}`,
            phone ? `رقمي: ${phone}` : "",
            `بخصوص: ${subject || "مشروعات iSKAN"}`,
            msg,
          ]
        : [
            `Hello, I am ${name || "..."}`,
            phone ? `My number: ${phone}` : "",
            `About: ${subject || "iSKAN projects"}`,
            msg,
          ];
    const text = encodeURIComponent(lines.filter(Boolean).join("\n"));
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank", "noopener");
  };

  return (
    <section className="section section--navy2 contact" id="contact">
      {withBg && (
        <div className="contact__bg">
          <Image src="/brand/cover.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
        </div>
      )}
      <div className="wrap">
        <div className="contact__inner">
          <div>
            <span className="eyebrow">{t.contactTitle}</span>
            <h2 className="h2">{locale === "ar" ? "اتكلم معانا مباشرة" : "Talk to us directly"}</h2>
            <p className="lead">{t.contactLead}</p>
            <a href={`tel:${site.phoneTel}`} className="phone-big mt2">{site.phone}</a>
            <div className="contact__acts">
              <a href={`tel:${site.phoneTel}`} className="btn btn--solid">
                <Icon name="phone" size={15} />
                {t.callNow}
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} className="btn btn--ghost" target="_blank" rel="noopener">
                <Icon name="whatsapp" size={16} />
                {t.whatsapp}
              </a>
            </div>
          </div>

          <form className="form" onSubmit={send}>
            <div className="field">
              <label htmlFor="cname">{t.name}</label>
              <input id="cname" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="cphone">{t.phone}</label>
              <input id="cphone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" dir="ltr" />
            </div>
            <div className="field">
              <label htmlFor="cmsg">{t.message}</label>
              <textarea
                id="cmsg"
                rows={3}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder={`${t.messagePlaceholder} ${subject || ""}`}
              />
            </div>
            <button type="submit" className="btn btn--solid">
              <Icon name="whatsapp" size={16} />
              {t.send}
            </button>
            <p className="form__note">{t.sendNote}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
