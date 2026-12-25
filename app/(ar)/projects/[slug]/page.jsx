import { notFound } from "next/navigation";
import ProjectView from "../../../../components/ProjectView";
import { projects, getProject } from "../../../../data/projects";
import { t } from "../../../../data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name.ar} | ${p.shortLocation.ar}`,
    description: p.intro.ar.slice(0, 155),
    openGraph: p.hero ? { images: [p.hero] } : undefined,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return <ProjectView project={p} t={t.ar} locale="ar" />;
}
