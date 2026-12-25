import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { priceFrom } from "../data/projects";

export default function ProjectCard({ project, t, locale, base }) {
  const href = `${base}/projects/${project.slug}`;
  return (
    <Link href={href} className="pcard" data-reveal>
      <div className="pcard__media">
        {project.hero ? (
          <Image
            src={project.hero}
            alt={project.heroAlt[locale]}
            fill
            sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div className="tcard">
            <Image src="/brand/logo-mark.png" alt="" width={200} height={110} className="tcard__mark" />
            <div className="tcard__top">
              <span>{t.projectNo} {String(project.order).padStart(2, "0")}</span>
              <span>{t.deliverySoon}</span>
            </div>
            <div>
              <div className="tcard__name">{project.name[locale]}</div>
              <div className="tcard__loc">{project.shortLocation[locale]}</div>
              <div className="tcard__lines"><i /><i /><i /></div>
            </div>
          </div>
        )}
      </div>
      <div className="pcard__body">
        <span className="pcard__loc">{project.shortLocation[locale]}</span>
        <span className="pcard__name">{project.name[locale]}</span>
        <span className="small muted">{project.tagline[locale]}</span>
        <div className="pcard__foot">
          <span className="pcard__price">
            {t.from} <b>{priceFrom(project).toLocaleString("en-US")}</b> {t.egp}
          </span>
          <Icon name="arrow" size={17} className="pcard__arrow" />
        </div>
      </div>
    </Link>
  );
}
