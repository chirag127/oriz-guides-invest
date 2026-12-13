export type JsonLd = Record<string, unknown>;

const CTX = 'https://schema.org';

export function webSiteLd(input: { name: string; url: string; description: string }): JsonLd {
  return { '@context': CTX, '@type': 'WebSite', inLanguage: 'en-IN', ...input };
}

export function breadcrumbLd(items: readonly { name: string; url: string }[]): JsonLd {
  return {
    '@context': CTX,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleLd(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  image: string;
}): JsonLd {
  return {
    '@context': CTX,
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    image: input.image,
    author: { '@type': 'Person', name: input.authorName, url: 'https://oriz.in/about/' },
    publisher: { '@type': 'Organization', name: 'Oriz', url: 'https://oriz.in/' },
  };
}

export function faqLd(faqs: readonly { question: string; answer: string }[]): JsonLd {
  return {
    '@context': CTX,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
