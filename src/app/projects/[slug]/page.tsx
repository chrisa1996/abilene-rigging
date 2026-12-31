import { notFound } from "next/navigation";
import { LandingArticle } from "@/components/LandingArticle";
import { getProjectPage, projectPagesContent } from "@/lib/landings";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projectPagesContent.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getProjectPage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
  });
}

export default async function ProjectTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getProjectPage(slug);
  if (!page) notFound();
  return <LandingArticle page={page} parent={{ href: "/projects", label: "Projects" }} />;
}
