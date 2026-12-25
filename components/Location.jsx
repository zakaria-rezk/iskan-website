import Icon from "./Icon";

export default function Location({ project, t, locale, dark = true }) {
  const q = encodeURIComponent(project.mapQuery || project.location[locale]);
  return (
    <div className="loc">
      <div>
        <span className="eyebrow">{t.location}</span>
        <p className="addr mt1" style={{ fontSize: "1.15rem" }}>
          <Icon name="pin" size={20} />
          {project.location[locale]}
        </p>
        <div className="hl mt2">
          {(project.nearby || []).map((n, i) => (
            <div className="hl__item" key={i} data-reveal style={{ "--d": `${i * 0.06}s` }}>
              <span className="hl__ico"><Icon name={n.icon} size={17} /></span>
              <span>{n[locale]}</span>
            </div>
          ))}
        </div>
        <a
          className="btn btn--ghost mt2"
          href={`https://www.google.com/maps/search/?api=1&query=${q}`}
          target="_blank"
          rel="noopener"
        >
          <Icon name="pin" size={15} />
          {t.openMap}
        </a>
      </div>
      <div className="map" data-reveal>
        <iframe
          title={`${project.name[locale]} map`}
          src={`https://maps.google.com/maps?q=${q}&z=14&output=embed&hl=${locale}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
