import { notFound } from "next/navigation";
import { LandingArticle } from "@/components/LandingArticle";
import { getTownPage, townPages } from "@/lib/landings";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return townPages.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getTownPage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
  });
}

export default async function TownLocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getTownPage(slug);
  if (!page) notFound();
  return <LandingArticle page={page} parent={{ href: "/locations", label: "Locations" }} />;
}
