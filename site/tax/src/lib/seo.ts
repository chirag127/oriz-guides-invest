// JSON-LD builders. Plain objects; the shell layout renders them as application/ld+json.
import { HUB } from './taxonomy';

export type JsonLd = Record<string, unknown>;

export interface Crumb {
  readonly name: string;
  readonly url: string;
}

export function canonicalUrl(relativePath: string): string {
  return new URL(relativePath.replace(/^\/+/, ''), HUB.url).href;
}

export function homeJsonLd(): JsonLd[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: HUB.name,
      url: HUB.url,
      description: HUB.description,
      inLanguage: 'en-IN',
    },
    breadcrumbsJsonLd([
      { name: 'Oriz', url: 'https://oriz.in/' },
      { name: 'Blog', url: 'https://oriz.in/blog/' },
      { name: HUB.title, url: HUB.url },
    ]),
  ];
}

export function breadcrumbsJsonLd(items: readonly Crumb[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface PostJsonLdInput {
  readonly title: string;
  readonly description: string;
  readonly slug: string;
  readonly published: string;
  readonly updated: string;
  readonly author: string;
  readonly breadcrumbs: readonly Crumb[];
  readonly faq?: readonly { question: string; answer: string }[];
}

export function postJsonLd(input: PostJsonLdInput): JsonLd[] {
  const url = canonicalUrl(`${input.slug}/`);
  const nodes: JsonLd[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: input.title,
      description: input.description,
      url,
      mainEntityOfPage: url,
      datePublished: input.published,
      dateModified: input.updated,
      inLanguage: 'en-IN',
      author: { '@type': 'Person', name: input.author },
      publisher: { '@type': 'Organization', name: 'Oriz', url: 'https://oriz.in/' },
    },
    breadcrumbsJsonLd(input.breadcrumbs),
  ];
  if (input.faq && input.faq.length > 0) {
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: input.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return nodes;
}
