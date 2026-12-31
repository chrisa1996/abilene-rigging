import { absoluteUrl, serviceAreas, site } from "@/lib/site";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.domain}/#business`,
    name: site.name,
    url: site.domain,
    telephone: site.phoneE164,
    description: site.tagline,
    image: "https://abilenerigging.com/og.jpg",
    areaServed: serviceAreas.map((area) => ({
      "@type": area.schemaType,
      name: `${area.name}, TX`,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "US",
    },
    knowsAbout: [
      "Machinery rigging",
      "Heavy equipment moving",
      "Data center equipment placement",
      "Crane and heavy lift planning",
      "Millwright installation",
      "OSHA rigging practices",
      "ASME B30 rigging standards",
    ],
  };
}

export function serviceSchema({
  name,
  description,
  path,
  areaServed,
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: { "@type": string; name: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${site.domain}/#business` },
    areaServed: areaServed ?? {
      "@type": "AdministrativeArea",
      name: "Abilene, Texas and the Big Country",
    },
    serviceType: name,
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
