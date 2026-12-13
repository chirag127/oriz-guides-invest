// Remark plugin: post bodies link to "/<slug>/". Under the /blog/tax base, prefix those root-relative links.
const BASE = '/blog/tax';

interface MdNode {
  type: string;
  url?: string;
  children?: MdNode[];
}

export function prefixBase(url: string, base = BASE): string {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  if (url === base || url.startsWith(`${base}/`)) return url;
  return `${base}${url}`;
}

function walk(node: MdNode): void {
  if (node.type === 'link' && typeof node.url === 'string') node.url = prefixBase(node.url);
  for (const child of node.children ?? []) walk(child);
}

export function remarkBase() {
  return (tree: MdNode) => walk(tree);
}
