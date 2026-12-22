import { siteConfig } from "@/config/site";

/** URL absoluta a partir de um caminho do site. */
export const abs = (path = "/") => `${siteConfig.siteUrl}${path === "/" ? "" : path}`;

/** Data de publicação dos guias e páginas de conteúdo (ISO). */
export const CONTENT_DATE = "2026-09-20";

/** Última revisão real das demais páginas (sitemap). Atualize ao mudar o conteúdo. */
export const SITE_UPDATED = "2026-12-22";

const agencyId = () => `${siteConfig.siteUrl}/#agencia`;

export function agencyLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": agencyId(),
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: abs("/brand/logo-512.png"),
    image: abs("/images/og.jpg"),
    description:
      "Agência de viagens que atende Parauapebas e a região de Carajás: passagens aéreas, hotéis e hospedagem, pacotes de viagem, passeios, ingressos, aluguel de veículos, assessoria para passaporte e check-in assistido. Viagens nacionais e internacionais, viagem em família, lua de mel e primeira viagem.",
    telephone: `+${siteConfig.whatsappNumber}`,
    sameAs: [siteConfig.instagramUrl],
    ...(siteConfig.cnpj ? { taxID: siteConfig.cnpj } : {}),
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    areaServed: [
      ...siteConfig.areaServed.map((name) => ({
        "@type": "City",
        name,
        containedInPlace: { "@type": "State", name: "Pará" },
      })),
      { "@type": "Country", name: "Brasil" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${siteConfig.whatsappNumber}`,
      availableLanguage: ["pt-BR"],
      url: `https://wa.me/${siteConfig.whatsappNumber}`,
    },
    knowsAbout: ["agência de viagens", "turismo", "viagens nacionais", "viagens internacionais", "passagens aéreas", "hotéis e hospedagem", "pacotes de viagem", "passeios e ingressos", "aluguel de veículos", "passaporte", "viagem em família", "lua de mel", "primeira viagem"],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#site`,
    url: siteConfig.siteUrl,
    name: siteConfig.name,
    inLanguage: "pt-BR",
    publisher: { "@id": agencyId() },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleLd(a: { title: string; description: string; path: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    inLanguage: "pt-BR",
    datePublished: CONTENT_DATE,
    dateModified: CONTENT_DATE,
    mainEntityOfPage: abs(a.path),
    image: abs(a.image ?? "/images/og.jpg"),
    author: { "@id": agencyId() },
    publisher: { "@id": agencyId() },
  };
}

export function serviceLd(s: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": agencyId() },
    serviceType: s.name,
  };
}

export function destinationLd(d: { name: string; description: string; path: string; image: string; country: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: d.name,
    description: d.description,
    url: abs(d.path),
    image: abs(d.image),
    containedInPlace: { "@type": "Country", name: d.country },
    touristType: ["Famílias", "Casais"],
  };
}
