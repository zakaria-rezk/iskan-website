"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import { site } from "../data/site";

export default function Header({ locale, t, base = "" }) {
  const pathname = usePathname() || "/";
  const altHref = pathname.startsWith("/en")
    ? pathname.replace(/^\/en/, "") || "/"
    : `/en${pathname === "/" ? "" : pathname}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: `${base}#projects`, label: t.nav.projects },
    { href: `${base}#listings`, label: t.nav.listings },
    { href: `${base}#about`, label: t.nav.about },
    { href: `${base}#contact`, label: t.nav.contact },
  ];

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header__inner">
          <Link href={base || "/"} className="brand" aria-label={site.brand}>
            <Image src="/brand/logo-mark.png" alt="" width={40} height={22} className="brand__mark" priority />
            <span className="brand__text">
              <span className="brand__word">iSKAN</span>
              <span className="brand__sub">{t.lang === "ar" ? "للتطوير العقاري" : "Real Estate Development"}</span>
            </span>
          </Link>

          <nav className="nav">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nav__link">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <a href={`tel:${site.phoneTel}`} className="btn btn--solid header__call">
              <Icon name="phone" size={15} />
              {site.phone}
            </a>
            <Link href={altHref} className="lang" aria-label="language">
              {t.langLabel}
            </Link>
            <button
              className={`burger${open ? " is-open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t.close : t.menu}
              aria-expanded={open}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer${open ? " is-open" : ""}`}>
        <nav className="drawer__links">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} className="drawer__link" onClick={() => setOpen(false)}>
              {l.label}
              <span>{String(i + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </nav>
        <div className="drawer__foot">
          <a href={`tel:${site.phoneTel}`} className="btn btn--solid">
            <Icon name="phone" size={15} />
            {site.phone}
          </a>
          <a href={`https://wa.me/${site.whatsapp}`} className="btn btn--ghost" target="_blank" rel="noopener">
            <Icon name="whatsapp" size={16} />
            {t.whatsapp}
          </a>
        </div>
      </div>
    </>
  );
}
