// Remark plugin: wraps the first use of each glossary term in a post in <Term id="..."> (an MDX JSX element).
// Runs at build time only. Headings, links, code and other JSX components are left alone.
import { GLOSSARY, type GlossaryTerm } from './glossary';

interface MdNode {
  type: string;
  value?: string;
  name?: string | null;
  children?: MdNode[];
  attributes?: { type: string; name: string; value: string }[];
}

/** Parents whose text is never marked. */
const SKIP_PARENTS = new Set([
  'heading',
  'link',
  'linkReference',
  'inlineCode',
  'code',
  'mdxJsxFlowElement',
  'mdxJsxTextElement',
  'definition',
  'footnoteDefinition',
]);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface Matcher {
  readonly term: GlossaryTerm;
  readonly regex: RegExp;
}

function buildMatchers(terms: readonly GlossaryTerm[]): Matcher[] {
  return terms.map((term) => {
    const alternatives = [...term.match].sort((a, b) => b.length - a.length).map(escapeRegex);
    // Word boundaries that also work next to punctuation such as "(AIS)" or "TDS,".
    const source = `(?<![A-Za-z0-9])(?:${alternatives.join('|')})(?![A-Za-z0-9])`;
    return { term, regex: new RegExp(source, term.ignoreCase ? 'i' : '') };
  });
}

function termElement(id: string, text: string): MdNode {
  return {
    type: 'mdxJsxTextElement',
    name: 'Term',
    attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
    children: [{ type: 'text', value: text }],
  };
}

/** Splits one text value into text and Term nodes, marking only terms not yet used. Mutates `used`. */
export function splitText(value: string, matchers: readonly Matcher[], used: Set<string>): MdNode[] | null {
  const out: MdNode[] = [];
  let rest = value;
  let changed = false;
  for (;;) {
    let best: { index: number; length: number; id: string } | undefined;
    for (const { term, regex } of matchers) {
      if (used.has(term.id)) continue;
      const found = regex.exec(rest);
      if (found && (best === undefined || found.index < best.index)) {
        best = { index: found.index, length: found[0].length, id: term.id };
      }
    }
    if (!best) break;
    changed = true;
    used.add(best.id);
    if (best.index > 0) out.push({ type: 'text', value: rest.slice(0, best.index) });
    out.push(termElement(best.id, rest.slice(best.index, best.index + best.length)));
    rest = rest.slice(best.index + best.length);
  }
  if (!changed) return null;
  if (rest.length > 0) out.push({ type: 'text', value: rest });
  return out;
}

function walk(node: MdNode, matchers: readonly Matcher[], used: Set<string>): void {
  if (!node.children || SKIP_PARENTS.has(node.type)) return;
  const next: MdNode[] = [];
  for (const child of node.children) {
    if (child.type === 'text' && typeof child.value === 'string') {
      const parts = splitText(child.value, matchers, used);
      if (parts) {
        next.push(...parts);
        continue;
      }
    } else {
      walk(child, matchers, used);
    }
    next.push(child);
  }
  node.children = next;
}

export function remarkGlossary(options: { terms?: readonly GlossaryTerm[] } = {}) {
  const matchers = buildMatchers(options.terms ?? GLOSSARY);
  return (tree: MdNode) => {
    walk(tree, matchers, new Set());
  };
}
