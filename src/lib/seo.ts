import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

const ogImage = {
  url: "https://abilenerigging.com/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Abilene Rigging machinery rigging and heavy equipment moving",
} as const;

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
