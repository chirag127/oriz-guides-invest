import type { Code, Paragraph, Parent, PhrasingContent, Root, Text } from 'mdast';
import { visit } from 'unist-util-visit';
import { buildGlossaryMatchers, type GlossaryEntry } from './glossary.ts';

interface MdxJsxAttribute {
  type: 'mdxJsxAttribute';
  name: string;
  value: string;
}

interface MdxJsxElementNode {
  type: 'mdxJsxFlowElement' | 'mdxJsxTextElement';
  name: string;
  attributes: MdxJsxAttribute[];
  children: unknown[];
}

/**
 * Remark plugin: converts fenced ```mermaid code blocks into `<Mermaid chart="..." />`
 * MDX JSX elements so the Mermaid library is lazy-loaded only on pages that use it.
 */
export function remarkMermaidBlocks() {
  return (tree: Root): void => {
    visit(tree, 'code', (node: Code, index: number | undefined, parent: Parent | undefined) => {
      if (index === undefined || !parent) return;
      if (node.lang?.trim().toLowerCase() !== 'mermaid') return;

      const jsxNode: MdxJsxElementNode = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value }],
        children: [],
      };
      parent.children.splice(index, 1, jsxNode as unknown as Paragraph);
    });
  };
}

/**
 * Remark plugin: wraps the first occurrence of each glossary term inside paragraph and list
 * text nodes in `<GlossaryTerm id="..." term="..." definition="..." category="..." />`.
 * Skips headings, links, inline code, code blocks and JSX elements.
 */
export function remarkGlossaryTerms() {
  const matchers = buildGlossaryMatchers();

  return (tree: Root): void => {
    const matchedIds = new Set<string>();

    const walk = (node: Parent, blocked: boolean): void => {
      const nodeType = node.type;
      const isBlocked =
        blocked ||
        nodeType === 'heading' ||
        nodeType === 'link' ||
        nodeType === 'linkReference' ||
        nodeType === 'code' ||
        nodeType === 'inlineCode' ||
        nodeType === 'mdxJsxFlowElement' ||
        nodeType === 'mdxJsxTextElement';

      if (isBlocked) return;

      const nextChildren: unknown[] = [];
      let changed = false;

      for (const child of node.children) {
        if (child.type === 'text') {
          const textNode = child as Text;
          const fragments = splitWithGlossary(textNode.value, matchedIds, matchers);
          if (fragments.length === 1 && fragments[0] === textNode.value) {
            nextChildren.push(child);
          } else {
            changed = true;
            for (const frag of fragments) {
              if (typeof frag === 'string') {
                if (frag.length > 0) nextChildren.push({ type: 'text', value: frag });
              } else {
                const jsx: MdxJsxElementNode = {
                  type: 'mdxJsxTextElement',
                  name: 'GlossaryTerm',
                  attributes: [
                    { type: 'mdxJsxAttribute', name: 'id', value: frag.entry.id },
                    { type: 'mdxJsxAttribute', name: 'term', value: frag.entry.term },
                    { type: 'mdxJsxAttribute', name: 'definition', value: frag.entry.short },
                    { type: 'mdxJsxAttribute', name: 'category', value: frag.entry.category },
                  ],
                  children: [{ type: 'text', value: frag.matched }],
                };
                nextChildren.push(jsx);
              }
            }
          }
        } else if ('children' in child && Array.isArray((child as Parent).children)) {
          walk(child as Parent, false);
          nextChildren.push(child);
        } else {
          nextChildren.push(child);
        }
      }

      if (changed) {
        node.children = nextChildren as PhrasingContent[];
      }
    };

    walk(tree, false);
  };
}

type SplitFragment = string | { readonly matched: string; readonly entry: GlossaryEntry };

function splitWithGlossary(
  text: string,
  matchedIds: Set<string>,
  matchers: readonly { phrase: string; regex: RegExp; entry: GlossaryEntry }[],
): SplitFragment[] {
  let bestIndex = Number.POSITIVE_INFINITY;
  let bestMatch: string | null = null;
  let bestEntry: GlossaryEntry | null = null;

  for (const item of matchers) {
    if (matchedIds.has(item.entry.id)) continue;
    const hit = item.regex.exec(text);
    if (!hit || hit.index === undefined) continue;
    if (hit.index < bestIndex || (hit.index === bestIndex && bestMatch && hit[0].length > bestMatch.length)) {
      bestIndex = hit.index;
      bestMatch = hit[0];
      bestEntry = item.entry;
    }
  }

  if (!bestMatch || !bestEntry || !Number.isFinite(bestIndex)) {
    return [text];
  }

  matchedIds.add(bestEntry.id);
  const before = text.slice(0, bestIndex);
  const after = text.slice(bestIndex + bestMatch.length);
  const rest = after.length > 0 ? splitWithGlossary(after, matchedIds, matchers) : [];
  return [before, { matched: bestMatch, entry: bestEntry }, ...rest];
}
