import Link from "next/link";
import Image from "next/image";
import { site } from "../data/site";

export default function Footer({ t, locale, base = "" }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link href={base || "/"} className="brand" style={{ marginBottom: "1rem" }}>
              <Image src="/brand/logo-mark.png" alt="" width={36} height={20} className="brand__mark" />
              <span className="brand__text">
                <span className="brand__word">iSKAN</span>
                <span className="brand__sub">{locale === "ar" ? "للتطوير العقاري" : "Real Estate Development"}</span>
              </span>
            </Link>
            <p className="small muted" style={{ maxWidth: "34ch" }}>{t.footerNote}</p>
          </div>
          <div>
            <div className="footer__title">{t.nav.projects}</div>
            <div className="footer__links">
              <Link href={`${base}#projects`}>{t.projectsTitle}</Link>
              <Link href={`${base}#listings`}>{t.listingTitle}</Link>
              <Link href={`${base}#about`}>{t.aboutTitle}</Link>
            </div>
          </div>
          <div>
            <div className="footer__title">{t.contactTitle}</div>
            <div className="footer__links">
              <a href={`tel:${site.phoneTel}`} className="num" dir="ltr">{site.phone}</a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">{t.whatsapp}</a>
              <span className="muted small">{site.city[locale]}</span>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {site.year} iSKAN. {t.rights}.</span>
          <span>{t.footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
