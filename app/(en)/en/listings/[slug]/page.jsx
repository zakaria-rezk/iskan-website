import { notFound } from "next/navigation";
import ListingView from "../../../../../components/ListingView";
import { listings, getListing } from "../../../../../data/listings";
import { t } from "../../../../../data/site";

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) return {};
  return { title: `${l.name.en} | ${l.location.en}` };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) notFound();
  return <ListingView listing={l} t={t.en} locale="en" />;
}
